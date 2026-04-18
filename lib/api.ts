import { CAMPERS_PER_PAGE, DEFAULT_API_BASE_URL } from "@/lib/constants";
import type {
  BookingRequestPayload,
  BookingRequestResponse,
  Camper,
  CamperFilters,
  CamperFiltersResponse,
  CamperReview,
  CampersResponse,
} from "@/types/campers";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL;

type GetCampersParams = {
  pageParam?: number;
  filters?: Partial<CamperFilters>;
  limit?: number;
};

function createSearchParams({
  pageParam = 1,
  filters,
  limit = CAMPERS_PER_PAGE,
}: GetCampersParams) {
  const searchParams = new URLSearchParams();

  searchParams.set("page", String(pageParam));
  searchParams.set("perPage", String(limit));

  if (filters?.location?.trim()) {
    searchParams.set("location", filters.location.trim());
  }

  if (filters?.form) {
    searchParams.set("form", filters.form);
  }

  if (filters?.engine) {
    searchParams.set("engine", filters.engine);
  }

  if (filters?.transmission) {
    searchParams.set("transmission", filters.transmission);
  }

  return searchParams;
}

export async function getCampers({
  pageParam = 1,
  filters,
  limit = CAMPERS_PER_PAGE,
}: GetCampersParams = {}): Promise<CampersResponse> {
  const searchParams = createSearchParams({ pageParam, filters, limit });
  const response = await fetch(`${API_BASE_URL}/campers?${searchParams}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load campers.");
  }

  return response.json();
}

export async function getCamperById(camperId: string): Promise<Camper> {
  const response = await fetch(`${API_BASE_URL}/campers/${camperId}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load camper.");
  }

  return response.json();
}

export async function getCamperReviews(
  camperId: string,
): Promise<CamperReview[]> {
  const response = await fetch(`${API_BASE_URL}/campers/${camperId}/reviews`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load camper reviews.");
  }

  return response.json();
}

export async function getCamperFilters(): Promise<CamperFiltersResponse> {
  const response = await fetch(`${API_BASE_URL}/campers/filters`, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error("Failed to load camper filters.");
  }

  return response.json();
}

export async function createBookingRequest(
  camperId: string,
  payload: BookingRequestPayload,
): Promise<BookingRequestResponse> {
  const response = await fetch(
    `${API_BASE_URL}/campers/${camperId}/booking-requests`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  if (!response.ok) {
    throw new Error("Failed to create booking request.");
  }

  return response.json();
}
