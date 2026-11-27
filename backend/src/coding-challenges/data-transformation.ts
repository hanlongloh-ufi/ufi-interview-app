import assert from 'node:assert/strict';

const employees = [
  { name: 'Mr Coffee', dept: 'IT', salary: 3000 },
  { name: 'Mr Tea', dept: 'Finance', salary: 2500 },
  { name: 'Ms Milo', dept: 'Finance', salary: 2600 },
  { name: 'Ms Milo', dept: 'Finance', salary: 2600 },
  { name: 'Ms Holick', dept: 'IT', salary: 2700 },
  { name: 'Mr Oolong', dept: 'IT', salary: 2400 },
];

const output = {
  IT: { employeeCount: 3, maxSalary: 3000 },
  Finance: { employeeCount: 3, maxSalary: 2600 },
};

const transformData = (employees: any) => {
  return {};
};

assert.deepEqual(transformData(employees), output);