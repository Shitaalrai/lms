import { format, formatDistanceToNowStrict } from "date-fns"

export const formattedDate = (date) => {
    return formatDistanceToNowStrict(
        new Date(date),
        { addSuffix: true })
}
export const monthFormattedDate = (date) =>{
    return format(new Date(date), "MMM d");
    
}

export const formatMoney = (v) => {
  const n = Number(v);
  if (n >= 1_000_000) return `Rs. ${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  if (n >= 1_000)     return `Rs. ${Math.round(n / 1_000)}K`;
  return `Rs. ${n}`;
};
export const formatNum = (n) => n.toLocaleString("en-IN");