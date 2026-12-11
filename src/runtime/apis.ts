// Local Next.js fallback shim for RedAI App Builder's virtual '@/runtime/apis'.
// On RedAI App Viewer, '@/runtime/apis' is provided by the platform runtime.

export interface ApiResponse<T = any> {
  statusCode: number;
  message?: string;
  result?: T;
}

export async function listRecordsAsync(_params: {
  path_param: { tableName: string };
  body?: Record<string, any>;
}): Promise<ApiResponse<{ list: any[] }>> {
  return { statusCode: 200, result: { list: [] } };
}

export async function countRecordsAsync(_params: {
  path_param: { tableName: string };
  body?: Record<string, any>;
}): Promise<ApiResponse<{ count: number }>> {
  return { statusCode: 200, result: { count: 0 } };
}

export async function createRecordsAsync(_params: {
  path_param: { tableName: string };
  body: any[];
}): Promise<ApiResponse<any[]>> {
  return { statusCode: 200, result: [] };
}

export async function updateRecordsAsync(_params: {
  path_param: { tableName: string };
  body: any[];
}): Promise<ApiResponse<any[]>> {
  return { statusCode: 200, result: [] };
}

export async function deleteByFilterAsync(_params: {
  path_param: { tableName: string };
  body: Record<string, any>;
}): Promise<ApiResponse<any>> {
  return { statusCode: 200, result: {} };
}

export async function linkRecordsBulkAsync(_params: {
  path_param: { tableName: string; fieldName: string };
  body: { recordId: string; refRowIds: string[] };
}): Promise<ApiResponse<any>> {
  return { statusCode: 200, result: {} };
}

export async function unlinkRecordsBulkAsync(_params: {
  path_param: { tableName: string; fieldName: string };
  body: { recordId: string; refRowIds: string[] };
}): Promise<ApiResponse<any>> {
  return { statusCode: 200, result: {} };
}
