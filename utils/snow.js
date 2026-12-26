// Holiday season only: 1 December to 6 January, every year.
export const inSeason = (day = new Date()) => day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6)
