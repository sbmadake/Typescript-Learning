export {};

interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

type UserPreview = Pick<User, "id" | "name">;
type UserUpdate = Partial<Omit<User, "id">>;
type UserDirectory = Record<string, UserPreview>;

const preview: UserPreview = { id: 1, name: "Dev" };
const update: UserUpdate = { active: false };
const directory: UserDirectory = { "1": preview };

console.log(preview, update, directory);
