declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: Record<string, unknown>,
        callback: (
          error: unknown,
          result: {
            event?: string;
            info?: { public_id: string; original_filename?: string; [key: string]: unknown };
          },
        ) => void,
      ) => { open: () => void };
    };
  }
}
