# Prueba Técnica 🔍

En esta prueba crearemos una búsqueda de usuarios consumiendo una API externa.

## Estructura del Proyecto

- Lógica de fetch separada en un custom hook (`useFetch`)
- Componente principal en JSX que consume el hook
- API utilizada: [API Users](https://frontend-test-assignment-api.abz.agency/api/v1/users)

## Custom Hook: useFetch.js

El siguiente código se encuentra en un archivo separado para mejor organización:

```javascript

export function useFetch(url) {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch(url)
            .then((response) => response.json())
            .then((data) => setData(data));
    }, [url]);

    return { data };
}

## Codigo del componente JSX donde se muestra los usuarios de la API


    const { data } = UseFetch(
        "https://frontend-test-assignment-api.abz.agency/api/v1/users"
    );

    return (
        <>

        // Si data.users = [{ id: 1, name: "Ana" }, { id: 2, name: "Luis" }]
        {data?.users?.map(user => (
        <li key={user.id}>{user.name}</li>
       ))}

       </>
    )

```

- Caracteristicas: 

- Mapea los usuarios recibidos de la API
- Manejo seguro con optional chaining (?.)
- Key único para cada elemento de la lista
