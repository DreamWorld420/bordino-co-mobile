import type { ResponseApiData } from "@/libs/http/interfaces";

export interface ConvertPointsResponse {
	message: string;
	tickets_created: number;
	total_points: number;
	required_points_per_ticket: number;
	points_used: number;
	remaining_points: number;
}

export type ConvertPointsApiResponse = ResponseApiData<ConvertPointsResponse>;
