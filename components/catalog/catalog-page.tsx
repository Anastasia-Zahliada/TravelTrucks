"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { getCamperFilters, getCampers } from "@/lib/api";
import { Icon } from "@/components/ui/icon";
import { CAMPERS_PER_PAGE } from "@/lib/constants";
import type {
  CamperEngine,
  CamperFilters,
  CamperForm,
  CamperTransmission,
} from "@/types/campers";
import { CamperCard } from "./camper-card";
import styles from "./catalog-page.module.css";

const initialFilters: CamperFilters = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};

const formOptions: Array<{ label: string; value: CamperForm }> = [
  { label: "Alcove", value: "alcove" },
  { label: "Panel Van", value: "panel_van" },
  { label: "Integrated", value: "integrated" },
  { label: "Semi Integrated", value: "semi_integrated" },
];

const engineOptions: Array<{ label: string; value: CamperEngine }> = [
  { label: "Diesel", value: "diesel" },
  { label: "Petrol", value: "petrol" },
  { label: "Hybrid", value: "hybrid" },
  { label: "Electric", value: "electric" },
];

const transmissionOptions: Array<{
  label: string;
  value: CamperTransmission;
}> = [
  { label: "Automatic", value: "automatic" },
  { label: "Manual", value: "manual" },
];

function formatFormLabel(form: CamperForm) {
  if (form === "panel_van") return "Panel Van";
  if (form === "integrated") return "Integrated";
  if (form === "semi_integrated") return "Semi Integrated";

  return "Alcove";
}

function formatEngineLabel(engine: CamperEngine) {
  return engine.charAt(0).toUpperCase() + engine.slice(1);
}

function formatTransmissionLabel(transmission: CamperTransmission) {
  if (transmission === "automatic") return "Automatic";

  return "Manual";
}

export function CatalogPage() {
  const [draftFilters, setDraftFilters] = useState<CamperFilters>(initialFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<CamperFilters>(initialFilters);

  const { data: availableFilters } = useQuery({
    queryKey: ["camper-filters"],
    queryFn: getCamperFilters,
    staleTime: Infinity,
  });

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ["campers", appliedFilters],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getCampers({
        pageParam,
        filters: appliedFilters,
        limit: CAMPERS_PER_PAGE,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const loadedItems = allPages.reduce(
        (total, page) => total + page.campers.length,
        0,
      );

      return loadedItems < lastPage.total && allPages.length < lastPage.totalPages
        ? allPages.length + 1
        : undefined;
    },
  });

  const camperFormOptions = useMemo(
    () =>
      (availableFilters?.forms ?? formOptions.map((option) => option.value)).map(
        (value) => ({
          value,
          label: formatFormLabel(value),
        }),
      ),
    [availableFilters],
  );

  const camperEngineOptions = useMemo(
    () =>
      (availableFilters?.engines ?? engineOptions.map((option) => option.value)).map(
        (value) => ({
          value,
          label: formatEngineLabel(value),
        }),
      ),
    [availableFilters],
  );

  const camperTransmissionOptions = useMemo(
    () =>
      (
        availableFilters?.transmissions ??
        transmissionOptions.map((option) => option.value)
      ).map((value) => ({
        value,
        label: formatTransmissionLabel(value),
      })),
    [availableFilters],
  );

  const campers = useMemo(
    () => data?.pages.flatMap((page) => page.campers) ?? [],
    [data],
  );

  const totalCampers = data?.pages[0]?.total ?? 0;

  const handleInputChange = (
    key: keyof CamperFilters,
    value: CamperFilters[keyof CamperFilters],
  ) => {
    setDraftFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
  };

  const handleSearch = () => {
    setAppliedFilters({
      location: draftFilters.location.trim(),
      form: draftFilters.form,
      engine: draftFilters.engine,
      transmission: draftFilters.transmission,
    });
  };

  const handleClear = () => {
    setDraftFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  return (
    <main className={`container ${styles.page}`}>
      <section className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <label className={styles.label} htmlFor="location">
              Location
            </label>
            <div className={styles.inputWrapper}>
              <Icon
                name="location"
                width={18}
                height={18}
                className={styles.inputIcon}
              />
              <input
                id="location"
                className={styles.input}
                type="text"
                placeholder="City"
                value={draftFilters.location}
                onChange={(event) =>
                  handleInputChange("location", event.target.value)
                }
              />
            </div>
          </div>

          <div className={styles.filtersSection}>
            <p className={styles.filtersTitle}>Filters</p>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Camper form</legend>
              <div className={styles.optionsList}>
                {camperFormOptions.map((option) => (
                  <label className={styles.optionItem} key={option.value}>
                    <input
                      className={styles.radio}
                      type="radio"
                      name="form"
                      checked={draftFilters.form === option.value}
                      onChange={() => handleInputChange("form", option.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Engine</legend>
              <div className={styles.optionsList}>
                {camperEngineOptions.map((option) => (
                  <label className={styles.optionItem} key={option.value}>
                    <input
                      className={styles.radio}
                      type="radio"
                      name="engine"
                      checked={draftFilters.engine === option.value}
                      onChange={() => handleInputChange("engine", option.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Transmission</legend>
              <div className={styles.optionsList}>
                {camperTransmissionOptions.map((option) => (
                  <label className={styles.optionItem} key={option.value}>
                    <input
                      className={styles.radio}
                      type="radio"
                      name="transmission"
                      checked={draftFilters.transmission === option.value}
                      onChange={() =>
                        handleInputChange("transmission", option.value)
                      }
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <button
            className={`primary-button ${styles.searchButton}`}
            type="button"
            onClick={handleSearch}
            disabled={isFetching && !isFetchingNextPage}
          >
            {isFetching && !isFetchingNextPage ? "Searching..." : "Search"}
          </button>
          <button
            className={`secondary-button ${styles.clearButton}`}
            type="button"
            onClick={handleClear}
            disabled={isFetching && !isFetchingNextPage}
          >
            <Icon name="close" width={12} height={12} className={styles.clearIcon} />
            Clear filters
          </button>
        </aside>

        <div className={styles.content}>
          {isLoading ? <p className={styles.message}>Loading campers...</p> : null}

          {error instanceof Error ? (
            <p className={styles.message}>{error.message}</p>
          ) : null}

          {!isLoading && !error && campers.length === 0 ? (
            <p className={styles.message}>
              No campers found for the selected filters.
            </p>
          ) : null}

          <ul className={styles.list}>
            {campers.map((camper, index) => (
              <li key={camper.id}>
                <CamperCard camper={camper} imagePriority={index < 2} />
              </li>
            ))}
          </ul>

          {campers.length > 0 && campers.length < totalCampers ? (
            <button
              className={`secondary-button ${styles.loadMoreButton}`}
              type="button"
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage || !hasNextPage}
            >
              {isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          ) : null}
        </div>
      </section>
    </main>
  );
}
