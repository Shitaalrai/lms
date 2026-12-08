const COLORS = [
    '#5B4BDB', '#0EA5A4', '#F97316', '#EC4899',
    '#2563EB', '#16A34A', '#7C3AED', '#E11D48',
]

export const getInitials = (title) => {
    if (!title || !title.trim()) return "UN";

    const words = title.trim().split(/\s+/);

    if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
    }


    const caps = words[0].match(/[A-Z]/g);
    if (caps && caps.length >= 2) return (caps[0] + caps[1]).toUpperCase();

    return words[0].slice(0, 2).toUpperCase();
};

const getColor = (name = '') => {
    let hash = 0
    for (const char of name) hash += char.charCodeAt(0)
    return COLORS[hash % COLORS.length]
}


const Avatar = ({ name, className }) => {


    return (
        <span
            className={`flex h-full w-full items-center justify-center rounded-full font-bold text-white ${className}`}

            style={{ backgroundColor: getColor(name) }}
        >
            {getInitials(name)}
        </span>
    )
}

export default Avatar