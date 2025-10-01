export const capitalizeFirstLetter = (string: string): string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export const nameFormatter = (lastName: string, firstName: string): string => {
    return `${lastName.toUpperCase()} ${capitalizeFirstLetter(firstName)}`
}