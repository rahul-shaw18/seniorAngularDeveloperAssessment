import { Role, Status } from "../enums/user-enum";

export type UserType = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export type ExtendedUser = UserType & {
  role: Role;
  status: Status;
  joinDate: string;
};

export type UserState =
  | { status: 'success'; data: ExtendedUser[] }
  | { status: 'loading' }
  | { status: 'error'; error: string };
