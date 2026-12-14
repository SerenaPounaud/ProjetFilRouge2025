import mongoose from "mongoose";

const { Schema, model } = mongoose;

const recipeSchema = new Schema(
    {
        nomRecette: {type: String, required: true},
        img: {type: String, required: true},
        temps: {type: String, required: true},
        nbPersonnes: {
            type: Number, 
            required: true, 
            min: 1,
            max: 10
        },
        ingredients: {
            type: [String], 
            required: true,
            validate: {
                validator: value => value.length > 0,
                message: "Il faut au moins un ingrédient"
            }
        },
        instructions: {type: String, required: true},
        categorie: {type: String, required: true},
        tags: {
            type: [String], 
            required: true,
            validate: {
                validator: value => value.length > 0,
                message: "Il faut au moins un mot-clé"
            }
        },
        source: {
            type: String,
            enum: ["local", "themealdb"],
            default: "local"
        },
        sourceId: {
            type: String,
            default: null,
            unique: true,
            sparse: true //ignore les valeurs nulles pour l'unicité
        },
        user: {type: Schema.Types.ObjectId, ref: "User", default: null}
    },
    {
        timestamps: {
            createdAt: "dateAjout",
            updatedAt: "dateModification"
        }
    }
);

const Recipe = model("Recipe", recipeSchema);

export default Recipe;