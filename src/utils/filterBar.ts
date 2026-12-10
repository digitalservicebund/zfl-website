/**
 * Shared Alpine.js state for filter bars. Both variants expose the same
 * methods, which `FilterButton.astro` relies on:
 *   toggleFilterType, isSelected, isInactive, matchesFilter
 *
 * Register under a page-specific name so multiple filter bars can coexist:
 *   Alpine.data("myFilter", filterBarData);
 */

/** Single-select: clicking a filter replaces the current one. */
export function filterBarData() {
  return {
    filterType: null as string | null,

    toggleFilterType(type: string) {
      this.filterType = this.filterType === type ? null : type;
    },

    isSelected(type: string) {
      return this.filterType === type;
    },

    isInactive(type: string) {
      return this.filterType !== null && this.filterType !== type;
    },

    matchesFilter(values: string[]) {
      return this.filterType === null || values.includes(this.filterType);
    },
  };
}

/** Multi-select: each filter is toggled independently. */
export function multiFilterBarData() {
  return {
    selectedFilters: [] as string[],

    toggleFilterType(type: string) {
      this.selectedFilters = this.selectedFilters.includes(type)
        ? this.selectedFilters.filter((t) => t !== type)
        : [...this.selectedFilters, type];
    },

    isSelected(type: string) {
      return this.selectedFilters.includes(type);
    },

    isInactive(type: string) {
      return this.selectedFilters.length > 0 && !this.isSelected(type);
    },

    matchesFilter(values: string[]) {
      return (
        this.selectedFilters.length === 0 ||
        values.some((v) => this.selectedFilters.includes(v))
      );
    },
  };
}
