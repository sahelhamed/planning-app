export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export async function handleApiResponse<T>(
  response: Response
): Promise<T> {
  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success || result.data === undefined) {
    throw new Error(result.message ?? "Something went wrong.");
  }

  return result.data;
}