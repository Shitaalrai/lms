import { formatDistanceToNowStrict } from "date-fns"

export const formattedDate = (date) => {
    return formatDistanceToNowStrict(
        new Date(date),
        { addSuffix: true })
}