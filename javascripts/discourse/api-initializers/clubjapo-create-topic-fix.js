import { apiInitializer } from "discourse/lib/api";

// Parche temporal: el botón «Nuevo tema» no hacía nada (ni en móvil ni en
// escritorio). El plugin discourse-custom-wizard instalado en el foro
// sobrescribe clickCreateTopicButton de d-navigation y llama a
// this.get("category.custom_fields.create_topic_wizard"), pero en el
// Discourse actual d-navigation es un componente Glimmer sin .get(), así
// que el click lanza «TypeError: this.get is not a function» y el editor
// nunca se abre.
//
// Aquí le damos a d-navigation un get() mínimo que lee la ruta desde sus
// args (category, etc.). Con eso el código del plugin vuelve a funcionar:
// si la categoría tiene asistente de creación, va a /w/<asistente>; si no,
// abre el editor normal.
//
// La versión actual del plugin ya lo arregla (usa this.args.category). Cuando
// el foro se reconstruya con el plugin al día, este archivo sobra y se puede
// borrar; mientras tanto no estorba: si la clase ya tiene get(), se usa esa.
export default apiInitializer((api) => {
  api.modifyClass(
    "component:d-navigation",
    (Superclass) =>
      class extends Superclass {
        get(path) {
          if (typeof super.get === "function") {
            return super.get(...arguments);
          }
          return String(path)
            .split(".")
            .reduce((obj, key) => obj?.[key], this.args ?? this);
        }
      }
  );
});
