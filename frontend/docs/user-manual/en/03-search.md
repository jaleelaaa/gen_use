# Chapter 3: Search

## Overview

The Search module provides a powerful Elasticsearch-powered search engine that allows you to find library materials quickly and efficiently. It features autocomplete suggestions, faceted filtering, and advanced search capabilities to help you locate exactly what you need.

**Key Features:**
- Real-time autocomplete suggestions
- Advanced faceted filtering (by type, language, subject, year)
- Full-text search across all catalog fields
- Paginated results with detailed item information
- Quick filter toggles for efficient searching

---

## Understanding the Search Interface

### Main Search Components

The Search page consists of three main sections:

![Search Page Empty State](../screenshots/03-search-empty.png)

**Figure 3.1: Search Page - Initial View**

1. **Search Bar** - Located at the top with autocomplete functionality
2. **Filter Sidebar** - Left panel with refinement options (can be toggled)
3. **Results Area** - Main content area showing search results

**Search Capabilities:**
- Search by title, author, subject, or any field
- Type-ahead suggestions appear as you type (after 2 characters)
- Results update dynamically with applied filters
- Full pagination support for large result sets

---

## How to Use the Search Feature

### Basic Search

**Step 1: Access the Search Page**
- Click on "Search" in the main navigation menu
- Or use the search icon in the header
- The Search page will load with an empty search bar

**Step 2: Enter Your Search Query**
- Click in the search box
- Type your search term (e.g., "library management", "physics", "Shakespeare")

![Search with Query Entered](../screenshots/03-search-typing.png)

**Figure 3.2: Entering a Search Query**

- As you type, autocomplete suggestions will appear after entering 2+ characters
- Select a suggestion by clicking it, or continue typing your own query

**Step 3: Execute the Search**
- Press **Enter** on your keyboard, OR
- Click the blue **Search** button
- Results will appear in the main content area

**Step 4: Review Results**
- Each result shows:
  - Title and subtitle
  - Author(s) / Contributors
  - Edition, publication year, and publisher
  - Subject tags
  - Languages

![Search Results Display](../screenshots/03-search-results.png)

**Figure 3.3: Search Results with Item Details**

- Results are paginated (20 items per page by default)

---

## Using Filters to Refine Results

### Filter Panel Overview

![Search Filter Options](../screenshots/03-search-filters.png)

**Figure 3.4: Search Filter Panel with Refinement Options**

The filter panel appears on the left side of the screen and provides multiple refinement options:

**Available Filters:**
1. **Publication Year Range** - Specify from/to years
2. **Instance Type** - Filter by material type (book, journal, etc.)
3. **Language** - Filter by language of material
4. **Subject** - Filter by subject classification

### Applying Filters

**Method 1: Year Range Filter**
```
1. Locate the "Publication Year" section in the filter panel
2. Enter a start year in the "From" field (e.g., 2000)
3. Enter an end year in the "To" field (e.g., 2023)
4. Click "Apply Filters" button
5. Results will update to show only items within that year range
```

**Method 2: Faceted Filters**
```
1. Scroll through the filter categories (Instance Type, Language, Subject)
2. Each option shows the number of matching items in parentheses
3. Click on a radio button to select that filter
4. Click "Apply Filters" to update results
5. Selected filters can be cleared individually or all at once
```

**Clearing Filters:**
- Click "Clear filter" below any individual filter category
- Click "Clear All" at the top of the filter panel to reset all filters
- Use the "Apply Filters" button to refresh results after clearing

### Toggling Filter Visibility

To maximize screen space for viewing results:
- Click the **Filter** button (with filter icon) in the search bar area
- This toggles the filter panel visibility
- Button text changes between "Show Filters" and "Hide Filters"

---

## Advanced Search Techniques

### Search Tips for Best Results

**1. Use Specific Terms**
- Instead of "book", try "introduction to biology"
- More specific queries return more relevant results

**2. Combine Filters**
- Search for "physics" + filter by Language: "English" + Year: 2010-2023
- This narrows results to recent English physics materials

**3. Use Author Names**
- Search by author name to find all works by that person
- Example: "Stephen King" or "Jane Austen"

**4. Subject-Based Searching**
- Use subject terms from your library's classification system
- Filter by subject facets to explore related materials

**5. Autocomplete Optimization**
- Let autocomplete guide your search terms
- Suggestions are based on actual catalog entries
- Selecting a suggestion ensures you're using indexed terms

---

## Understanding Search Results

### Result Card Information

Each search result displays comprehensive information:

**Primary Information:**
- **Title & Subtitle** - Full title displayed prominently at top
- **Authors/Contributors** - Listed below title with names separated by commas

**Publication Details:**
- **Edition** - Which edition of the work (1st, 2nd, Revised, etc.)
- **Year** - Publication year
- **Publisher** - Publishing house or organization

**Classification & Access:**
- **Subject Tags** - Blue tags showing subject classifications (up to 5 displayed)
- **Languages** - Language(s) of the material
- **Instance Type** - Type indicator (book, journal, manuscript, etc.)

### Pagination Controls

Navigate through large result sets:
- **Previous/Next Buttons** - Move backward/forward one page
- **Page Numbers** - Click any page number to jump directly
- **Active Page** - Highlighted in blue
- **Results Counter** - Shows "Showing 1 to 20 of 150 results"

**Pagination Tips:**
- Page numbers show 5 pages at a time
- Clicking "Next" automatically scrolls to top of page
- Use page numbers for quick jumps to specific sections

---

## Common Search Scenarios

### Scenario 1: Finding Books by a Specific Author

```
Task: Find all books by "Margaret Atwood"

Steps:
1. Go to Search page
2. Type "Margaret Atwood" in search box
3. Press Enter or click Search
4. (Optional) Filter by Instance Type: "Book" to exclude journals/articles
5. Review results - all materials by or about Margaret Atwood
```

### Scenario 2: Finding Recent Materials on a Topic

```
Task: Find recent books on artificial intelligence

Steps:
1. Type "artificial intelligence" in search box
2. Execute search
3. In filter panel, set Year From: 2020, To: 2024
4. (Optional) Select Language: English
5. Click "Apply Filters"
6. Results now show only recent AI materials
```

### Scenario 3: Exploring a Subject Area

```
Task: Browse all materials in "Environmental Science"

Steps:
1. Type "environmental science" and search
2. Review the Subject facets in filter panel
3. Click on the most relevant subject tag
4. Apply filters to see all materials in that classification
5. Use additional filters to narrow further (year, language, type)
```

### Scenario 4: Finding Materials in a Specific Language

```
Task: Find Arabic language books

Steps:
1. Leave search box empty OR enter a general term
2. Scroll to Language filter in sidebar
3. Select "Arabic" from the language options
4. Click "Apply Filters"
5. Results show only Arabic language materials
```

---

## Search Service Status

### Service Availability

The search feature relies on Elasticsearch service:

**Normal Operation:**
- Search bar is active and responsive
- Autocomplete suggestions appear
- Filters load with facet counts
- Results display quickly

**Service Unavailable:**
- Yellow warning banner appears at top
- Message explains search service is temporarily unavailable
- **Retry Connection** button allows you to check if service is restored
- Basic catalog browsing may still be available through Inventory module

**What to Do If Search Is Unavailable:**
1. Click "Retry Connection" to check if service has resumed
2. Wait a few minutes and try again
3. Use the Inventory module to browse catalog manually
4. Contact system administrator if issue persists

---

## Troubleshooting

### No Results Found

**Problem:** Search returns "No results found"

**Solutions:**
- Check spelling of search terms
- Try broader search terms (e.g., "science" instead of "quantum chromodynamics")
- Remove or adjust filters that might be too restrictive
- Clear all filters and search again
- Try searching for part of a word or phrase

### Autocomplete Not Working

**Problem:** Suggestions don't appear when typing

**Solutions:**
- Type at least 2 characters to trigger autocomplete
- Wait 0.3 seconds for suggestions to load
- Check that search service is available (no warning banner)
- Try refreshing the page

### Filters Not Applying

**Problem:** Selecting filters doesn't change results

**Solutions:**
- Make sure to click "Apply Filters" button after selecting options
- Check that you have search results before applying filters
- Try clearing all filters and starting fresh
- Refresh the page if filters appear unresponsive

### Slow Search Performance

**Problem:** Search takes a long time to return results

**Solutions:**
- Simplify your search query
- Reduce the number of active filters
- Check your internet connection
- Contact administrator if persistent - may indicate server issues

---

## Best Practices

### Efficient Searching

**1. Start Broad, Then Narrow**
- Begin with general terms
- Use filters to progressively refine results
- This helps you understand what's available

**2. Use Filters Strategically**
- Apply the most important filter first
- Check facet counts to see what's available
- Combine filters for precise results

**3. Leverage Autocomplete**
- Pay attention to suggested terms
- These reflect actual catalog entries
- Selecting suggestions can improve result relevance

**4. Bookmark Useful Searches**
- Use browser bookmarks for frequently-used filter combinations
- Save URLs of useful result pages for quick access

**5. Check Publication Details**
- Review edition and year information carefully
- Ensure you're selecting the right version of a work
- Note language to avoid ordering wrong translation

### Power User Tips

**Wildcard Searching:**
- While not explicitly shown, Elasticsearch supports partial matching
- Typing partial words often returns full matches

**Subject Classification:**
- Learn your library's subject classification system
- Use subject filters to explore entire topic areas
- Subject browsing often reveals unexpected relevant materials

**Combining Search + Browse:**
- Use Search to find specific items
- Use subject filters to discover related materials
- Switch to Inventory module for call number browsing

---

## Related Features

**Inventory Module** (Chapter 4)
- Browse complete catalog by call number
- View detailed item information
- Check availability status

**Circulation** (Chapter 8)
- Request items from search results
- Place holds on checked-out materials
- View your borrowed items

**Course Reserves** (Chapter 10)
- Search for course materials
- Filter by course number or instructor

---

**Related Chapters:**
- [Chapter 4: Inventory/Books](#) - Browse and manage catalog entries
- [Chapter 8: Circulation](#) - Borrow and request materials
- [Chapter 10: Courses](#) - Access course reserves

**Last Updated:** November 4, 2025
