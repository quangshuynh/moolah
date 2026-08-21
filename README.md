# Moolah

Moolah is a React-based income and salary calculator for comparing
hourly wages, estimating earnings from one or multiple jobs, and
converting annual salaries into useful time-based breakdowns.

## Features

-   Hourly wage calculator
-   Support for multiple jobs
-   Editable job names
-   Weekly, monthly, annual, and custom income estimates
-   Optional start/end date ranges
-   Ability to exclude selected weekdays from date-range calculations
-   Hourly, daily, weekly, monthly, and yearly wage statistics
-   Annual salary calculator
-   Custom salary calculations for seconds, minutes, hours, days, weeks,
    months, and years
-   Dark and light mode
-   Responsive React interface

## How It Works

Moolah has two calculator modes:

### Hourly Wage

Enter an hourly wage along with hours and days worked. You can add
multiple jobs and calculate the combined income.

For each job, Moolah can also display estimates for:

-   Hourly income
-   Daily income
-   Weekly income
-   Monthly income
-   Yearly income

You can optionally enable a date range, select a start and end date,
specify working hours, and exclude particular days of the week.

### Yearly Salary

Enter an annual salary to see estimated:

-   Hourly pay
-   Daily pay
-   Weekly pay
-   Monthly pay
-   Yearly pay

These estimates assume 2,080 working hours, 260 working days, and 52
weeks per year.

The custom-time calculator can also estimate how much of an annual
salary corresponds to a specific number of seconds, minutes, hours,
days, weeks, months, or years.

## Getting Started

### Prerequisites

Install a current version of Node.js and npm.

### Installation

Clone or download the project and open the project directory:

``` bash
cd moolah
```

Install dependencies:

``` bash
npm install
```

Start the development server:

``` bash
npm start
```

Then open the local URL shown by your React development environment.

If the project uses a different package script, check `package.json` and
run the corresponding development command.

## Usage

### Calculate hourly income

1.  Select **Hourly Wage**.
2.  Enter your hourly wage.
3.  Enter hours worked and, if applicable, days worked.
4.  Use **Add Job** to include additional jobs.
5.  Click **Calculate Total Income**.
6.  Switch between weekly, monthly, annual, or custom income views.

### Calculate income over a date range

1.  Enter the hourly wage for a job.
2.  Select **Show Date Range**.
3.  Choose the start and end dates.
4.  Enter the working hours.
5.  Select any weekdays that should be excluded.
6.  Calculate the total income.

### Convert an annual salary

1.  Select **Yearly Salary**.
2.  Enter an annual salary.
3.  Review the hourly, daily, weekly, monthly, and yearly breakdown.
4.  Optionally enter a custom amount of time for another estimate.

## Calculation Assumptions

Annual salary conversions use the following assumptions:

``` text
2,080 working hours per year
260 working days per year
52 weeks per year
12 months per year
```

For ordinary hourly-wage results, the calculated total is treated as
weekly income when converting it to monthly or annual estimates.

## Main Component

The provided implementation is centered around the React `App`
component:

``` text
src/
├── App.js
└── App.css
```

`App.js` contains the calculator state, calculation logic, job
management, date-range handling, theme switching, and rendered
interface.

## Notes

-   Calculations are estimates and do not account for taxes, overtime
    rules, benefits, deductions, unpaid breaks, holidays, or other
    payroll adjustments.
-   Date-range calculations depend on the selected dates and excluded
    weekdays.
-   Salary conversions use fixed assumptions and may differ from an
    employer's actual payroll schedule.
-   Monetary results are displayed to two decimal places.

## License

No license is specified. Add a license before distributing the project
if you want to define how others may use, modify, or redistribute it.
