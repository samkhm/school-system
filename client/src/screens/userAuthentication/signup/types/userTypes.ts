// types.ts
export type SignupFormData  = {
    first_name: string
    last_name: string
    middle_name: string
    gender: string;
    date_of_birth: string;
    email: string
    image: File | null
    guardian_first_name: string
    guardian_last_name: string
    guardian_phone: string
    password: string;    
  }

  export type LoginFormData = {
    identifier: string;
    password: string;
  }


export type User = {
  id: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  gender: string;
  date_of_birth: string;
  email: string;
  image: string;
  guardian_first_name: string;
  guardian_last_name: string;
  guardian_phone: string;
}