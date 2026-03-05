import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("courses").insert([
        { name: "CSS"},
        { name: "Javascript"},
        { name: "Node.js"},
        { name: "React"},
        { name: "Git"},
        { name: "GitHub"},
        { name: "Typescript"},
        { name: "Express.js"},
        { name: "Banco de Dados"},
    ]);
};
