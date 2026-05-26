let personajes = JSON.parse(localStorage.getItem("personajes")) || [

    {
        id:1,
        descripcion:"Líder del equipo y amante de los autos",
        habilidades:["Conducción","Liderazgo","Mecánica"],
        nombrePersonaje:"Dominic Toretto",
        url_imagen:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
        edad:40,
        altura:1.85,
        esVillano:false
    },

    {
        id:2,
        descripcion:"Experto conductor y ex policía",
        habilidades:["Velocidad","Estrategia","Carreras"],
        nombrePersonaje:"Brian O'Conner",
        url_imagen:"https://images.unsplash.com/photo-1503376780353-7e6692767b70",
        edad:38,
        altura:1.82,
        esVillano:false
    }

];