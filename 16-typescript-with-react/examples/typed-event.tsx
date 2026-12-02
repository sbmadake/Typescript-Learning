import type { ChangeEvent } from "react";

export function SearchBox() {
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    console.log(event.currentTarget.value);
  };

  return <input type="search" onChange={handleChange} placeholder="Search" />;
}
