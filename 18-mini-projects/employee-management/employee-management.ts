export {};

interface Employee {
  id: number;
  name: string;
  department: string;
  monthlySalary: number;
}

class EmployeeService {
  private employees: Employee[] = [];

  add(employee: Employee): void {
    if (this.employees.some(item => item.id === employee.id)) {
      throw new Error("Employee ID already exists");
    }
    if (employee.monthlySalary <= 0) throw new Error("Salary must be positive");
    this.employees.push(employee);
  }

  findById(id: number): Employee | undefined {
    return this.employees.find(employee => employee.id === id);
  }

  listByDepartment(department: string): Employee[] {
    return this.employees.filter(employee => employee.department === department);
  }

  annualSalary(id: number): number {
    const employee = this.findById(id);
    if (!employee) throw new Error("Employee not found");
    return employee.monthlySalary * 12;
  }
}

const service = new EmployeeService();
service.add({ id: 1, name: "Meera", department: "Engineering", monthlySalary: 60000 });
console.log(service.findById(1));
console.log("Annual salary:", service.annualSalary(1));
