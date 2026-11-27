import { randomInt } from 'node:crypto';

const firstNames = ['Avery', 'Jordan', 'Morgan', 'Riley', 'Taylor', 'Casey'];
const lastNames = ['Brooks', 'Chen', 'Patel', 'Rivera', 'Singh', 'Wilson'];
const users = Array.from({ length: 10 }, (_, index) => {
  const id = index + 1;
  const firstName = firstNames[randomInt(firstNames.length)];
  const lastName = lastNames[randomInt(lastNames.length)];

  return {
    id,
    firstName,
    lastName,
    email: `${firstName}.${lastName}.${id}@example.com`.toLowerCase(),
  };
});

export function getUsers() {
  return users;
}