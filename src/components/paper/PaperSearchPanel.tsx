import { AdvancedSearchParams, SearchField, SearchItem } from '@/lib/cosmic-papers';
import { useState } from 'react';
import Image from 'next/image';

export interface PaperSearchPanelProps {
  searchQuery: AdvancedSearchParams;
  setSearchQuery: (query: AdvancedSearchParams) => void;
  onSubmit: () => void;
  loading: boolean;
}

const defaultSearchItem: SearchItem = {
  field: "anywhere",
  searchTerm: ""
};

const normalizeSearchTerm = (str: string) => str.trim().replace(/\s+/g, " ");
const normalizeTags = (str: string) => str.trim().replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ");

const isWebKit = () => {
  if (typeof window === 'undefined') return false;
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
};

const STYLE_PARTS = {
  border: "border border-[#9F9393] focus:ring-1 focus:ring-[#9F9393] outline-none",
  inputText:  "w-full px-4 py-3 text-black placeholder-[#9F9393] placeholder:italic",
  selectText: "w-full px-4 py-3 text-black appearance-none",
  dateText:   "w-44 px-4 py-3 uppercase",
  heading: "uppercase text-left",
};

// Placeholder date input text color is calculated and cannot be directly styled in Safari.
// https://github.com/tailwindlabs/tailwindcss-forms/issues/38#issuecomment-1897810020
// another possible solution would be: https://stackoverflow.com/questions/73896040/date-input-placeholder-has-strange-text-color-in-safari
const getDatePlaceholderColor = () => isWebKit() ? 'text-[#d0d0d0]' : 'text-[#9F9393]';

const STYLES = {
  input:    `${STYLE_PARTS.border} ${STYLE_PARTS.inputText}`,
  select:   `${STYLE_PARTS.border} ${STYLE_PARTS.selectText}`,
  date:     `${STYLE_PARTS.border} ${STYLE_PARTS.dateText}`,
  heading:  `${STYLE_PARTS.heading}`,
};

export default function PaperSearchPanel(
  { searchQuery, setSearchQuery, onSubmit, loading }: PaperSearchPanelProps
) {
  const [newItemField, setNewItemField] = useState<SearchField>(defaultSearchItem.field);
  const [newItemTerm, setNewItemTerm] = useState(defaultSearchItem.searchTerm);

  const onSearchClicked = () => {
    if (newItemTerm.trim() !== "") {
      addSearchItem();
    }
    onSubmit();
  };

  const addSearchItem = () => {
    const item: SearchItem = {
      field: newItemField,
      searchTerm: newItemTerm
    };
    setSearchQuery({
      ...searchQuery,
      searchItems: [...searchQuery.searchItems, item]
    });
    // Reset the new item inputs
    setNewItemField(defaultSearchItem.field);
    setNewItemTerm(defaultSearchItem.searchTerm);
  };

  const removeSearchItem = (index: number) => {
    setSearchQuery({
      ...searchQuery,
      searchItems: searchQuery.searchItems.filter((_, i) => i !== index)
    });
  };

  const updateSearchItem = (index: number, field: keyof SearchItem, value: string) => {
    const items = searchQuery.searchItems;
    items[index] = { ...items[index], [field]: value };
    setSearchQuery({
      ...searchQuery,
      searchItems: items
    });
  };

  return (
    <div className="px-8 py-8 border border-[#9F9393] mt-8">
      {/* Headers */}
      <div className="mb-6">
        <div className="grid grid-cols-[1fr_7rem_2.5rem] gap-4 mb-2">
          <label className="uppercase text-left">
            Terms
          </label>
          <label className="uppercase text-left">
            Field
          </label>
          <div />
        </div>

        {/* Dynamic search items */}
        {searchQuery.searchItems.map((item, i) => (
          <div key={i} className="grid grid-cols-[1fr_7rem_2.5rem] gap-4 mb-3 items-center">
            <input
              type="text"
              placeholder="Enter search term"
              className={STYLES.input}
              value={item.searchTerm}
              onChange={(e) => updateSearchItem(i, "searchTerm", e.target.value)}
              onBlur={(e) => updateSearchItem(i, "searchTerm", normalizeSearchTerm(e.target.value))}
            />
            <select
              className={STYLES.select}
              value={item.field}
              onChange={(e) => updateSearchItem(i, "field", e.target.value)}
              aria-label={`Field for term ${i + 1}`}
            >
              <option value="anywhere">Anywhere</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="abstract">Abstract</option>
              <option value="content">Content</option>
            </select>

            <button
              type="button"
              aria-label="Remove"
              onClick={() => removeSearchItem(i)}
              className="inline-flex h-10 w-10 items-center justify-center"
            >
              <Image src="/circle-x.svg" alt="Remove" width={25} height={25} className="text-black" />
            </button>
          </div>
        ))}

        {/* Always visible new item row */}
        <div className="grid grid-cols-[1fr_7rem_2.5rem] gap-4 mb-3 items-center">
          <input
            type="text"
            placeholder="Enter search term"
            className={STYLES.input}
            value={newItemTerm}
            onChange={(e) => setNewItemTerm(e.target.value)}
            onBlur={(e) => (e.currentTarget.value = normalizeSearchTerm(e.currentTarget.value))}
          />
          <select
            className={STYLES.select}
            value={newItemField}
            onChange={(e) => setNewItemField(e.target.value as SearchField)}
          >
            <option value="anywhere">Anywhere</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="abstract">Abstract</option>
            <option value="content">Content</option>
          </select>

          <button
            type="button"
            aria-label="Add"
            onClick={addSearchItem}
            disabled={newItemTerm.trim() === ""}
            className="inline-flex h-10 w-10 items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Image src="/circle-plus.svg" alt="Add" width={25} height={25} />
          </button>
        </div>
      </div>

      {/* Publication Date */}
      <div className="mb-6">
        <label className={`block mb-2 ${STYLES.heading}`}>
          Publication Date
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2">
            <input
              type="date"
              className={`
                ${STYLES.date}
                ${searchQuery?.from && !isNaN(new Date(searchQuery.from).getTime()) ? 'text-black' : getDatePlaceholderColor()}
              `}
              max={searchQuery.to || new Date().toLocaleDateString('en-CA')}
              value={searchQuery.from || ''}
              onChange={(e) => setSearchQuery({ ...searchQuery, from: e.target.value })}
            />
            {searchQuery.from && (
              <button
                type="button"
                aria-label="Clear from date"
                onClick={() => {
                  const updatedQuery = { ...searchQuery };
                  delete updatedQuery.from;
                  setSearchQuery(updatedQuery);
                }}
                className="inline-flex h-6 w-6 items-center justify-center text-[#9F9393] hover:text-black"
              >
                <Image src="/circle-x.svg" alt="Clear" width={20} height={20} />
              </button>
            )}
          </div>
          <span className="text-black">to</span>
          <div className="inline-flex items-center gap-2">
            <input
              type="date"
              className={`
                ${STYLES.date}
                ${searchQuery?.to && !isNaN(new Date(searchQuery.to).getTime()) ? 'text-black' : getDatePlaceholderColor()}
              `}
              min={searchQuery.from || ''}
              max={new Date().toLocaleDateString('en-CA')}
              value={searchQuery.to || ''}
              onChange={(e) => setSearchQuery({ ...searchQuery, to: e.target.value })}
            />
            {searchQuery.to && (
              <button
                type="button"
                aria-label="Clear to date"
                onClick={() => {
                  const updatedQuery = { ...searchQuery };
                  delete updatedQuery.to;
                  setSearchQuery(updatedQuery);
                }}
                className="inline-flex h-6 w-6 items-center justify-center text-[#9F9393] hover:text-black"
              >
                <Image src="/circle-x.svg" alt="Clear" width={20} height={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Keywords */}
      <div className="mb-6">
        <label className={`block mb-2 ${STYLES.heading}`}>
          Keywords
        </label>
        <input
          type="text"
          placeholder="Separate each tag with a comma"
          className={STYLES.input}
          value={searchQuery.tags || ""}
          onChange={(e) => setSearchQuery({ ...searchQuery, tags: e.target.value })}
          onBlur={(e) => {e.currentTarget.value = normalizeTags(e.currentTarget.value)}}
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          onClick={onSearchClicked}
          disabled={loading}
          className="font-sans hover:bg-primary-mid transition duration-300 bg-[var(--primary-bright)] px-5 py-3 text-white focus:outline-none focus:ring-3 focus:ring-[#9F9393]"
        >
          {loading ? "Searching..." : "Submit advanced search"}
        </button>
      </div>
    </div>
  );
}