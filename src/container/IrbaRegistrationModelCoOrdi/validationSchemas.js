import dayjs from "dayjs";
import * as Yup from "yup";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrAfter);

export const minYear = dayjs("1700-01-01");

// This will give you Dec 31st of the previous year
// export const maxYear = dayjs().subtract(1, 'year').endOf('year');
export const maxYear = dayjs().subtract(1, "year").format("YYYY-MM");
export const maxDate = dayjs();

// Custom Email Regex
const emailRegex =
  /^[_A-Za-z0-9-\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;

const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

const cgpaRegex = /^[0-9.]+$/;
const gradeRegex = /^[A-Za-z+]+$/;
const digitsOnlyRegex = /^[0-9]+$/;

const nonIndiaStateRegex = /^[A-Za-z.\-(),\/ ]+$/;

export function getExpectedYear(minYear, yearsToAdd) {
  console.log("minYear", minYear);

  return dayjs(minYear).add(yearsToAdd, "year").format("YYYY-MM-DD");
}

export const fallbackSchema = Yup.object({}); // valid no-op schema
