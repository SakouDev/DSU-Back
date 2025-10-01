"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nameFormatter = exports.capitalizeFirstLetter = void 0;
const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};
exports.capitalizeFirstLetter = capitalizeFirstLetter;
const nameFormatter = (lastName, firstName) => {
    return `${lastName.toUpperCase()} ${(0, exports.capitalizeFirstLetter)(firstName)}`;
};
exports.nameFormatter = nameFormatter;
