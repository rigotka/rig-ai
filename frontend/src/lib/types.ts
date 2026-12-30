// photo
export interface PhotoSearchRequest {
  method: "code" | "without";
  code: string;
  city: string;
  school: string;
  lastName: string;
  firstName: string;
  className: string;
}

export interface Image {
  id: number;
  url: string;
  price: number;
}

// PhotoSession
export interface PhotoSession {
  fullName: string;
  phone: string;
  city: string;
  school: string;
  class: string;
  comment: string | null;
  status: string;
  note: string;
}

export interface CreatePhotoSessionRequest {
  fullName: string;
  phone: string;
  city: string;
  school: string;
  class: string;
  comment: string | null;
}

// Subjects
// export interface CreateSubjectRequest {
//   id: string;
//   name: string;
//   tags: string;
//   gender: string;
//   positivePrompt: string;
//   negativePrompt: string;
//   referenceKey: string;
// }

export interface Subject {
  id: string;
  name: string;
  tag: string;
  gender: number;
  positivePrompt: string;
  negativePrompt: string;
  referenceKey: string;
  referenceUrl: string;
}

// Individual Order
export type Preview = { id: string; file: File; url: string };

export type Gender = 1 | 2;
