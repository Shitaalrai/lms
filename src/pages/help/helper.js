import { format, formatDistanceToNowStrict } from "date-fns"

export const formattedDate = (date) => {
    return formatDistanceToNowStrict(
        new Date(date),
        { addSuffix: true })
}
export const monthFormattedDate = (date) =>{
    return format(new Date(date), "MMM d");
    
}