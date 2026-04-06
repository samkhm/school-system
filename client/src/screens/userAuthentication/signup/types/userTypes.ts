// types.ts
export type FormData = {
    fname: string
    lname: string
    email: string
    image: File | null
    guardianName: string
    guardianPhone: string
  }

export type User = {
  id: string;
  name: string;
  email: string;
  image: string;
  guardianName: string;
  guardianPhone: string;
}