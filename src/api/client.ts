/**
 * Basic API client setup.
 * For now we mock responses to support offline-first testing and future backend integration.
 */

export const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    // In a real app, this would be a fetch or axios call.
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({} as T);
      }, 500);
    });
  },
  post: async <T>(url: string, data: any): Promise<T> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({} as T);
      }, 500);
    });
  },
};
