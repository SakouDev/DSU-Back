"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Association = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const associationSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true
    },
    manager: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    mail: {
        type: String,
        required: true
    },
    bookings: [{
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "Item"
        }],
    items: [{
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "Item"
        }],
    subscription: {
        type: mongoose_1.default.Schema.Types.Mixed,
        required: false,
        default: false
    },
    //TODO Extra info
    // abbreviation: {
    //     type: String,
    //     required: true
    // },
    // secondaryAddress: {
    //     type: String,
    //     required: false
    // },
    // website: {
    //     type: String,
    //     required: false
    // },
    // //TODO ??? Président, trésorier, secrétaire
    // // managerTeam: [{
    // //     type: String,
    // //     required: false
    // // }],
    // members: {
    //     type: Number,
    //     required: true
    // },
    // employees: {
    //     type: Number,
    //     required: true
    // },
    // //TODO ?
    // // montantAdhesion??: {
    // //     type: String,
    // //     required: false
    // // },
    // // Activités, Lieux, Horaires, Permanences ???
    // //Date déclaration à la préfecture, N°W62, N° SIRET, Code APE, Lieu, Numéro enregistrement à la sous prefecture (VALDEC), affiliations, agréments
    // //Attentes et besoins: formations ???
    // //Debats: ???
    // //Internet:
    // miniWebsiteCreation: {
    //     type: Boolean,
    //     required: true
    // },
    // announcements: {
    //     type: Boolean,
    //     required: true
    // }
});
exports.Association = mongoose_1.default.model('Association', associationSchema);
