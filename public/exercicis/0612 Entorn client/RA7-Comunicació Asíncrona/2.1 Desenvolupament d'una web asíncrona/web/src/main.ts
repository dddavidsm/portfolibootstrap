interface Factura {
  codfac?: string;
  fecha: string;
  iva: number;
  codcli?: string;
  codven?: string;
  nom_cli?: string;
  nom_ven?: string;
}

interface Cliente {
  codcli: string;
  nombre: string;
}

interface Vendedor {
  codven: string;
  nombre: string;
}

const API_BASE = "http://localhost:3000/api";
const pageSize = 10;
let currentPage = 1;
let facturas: Factura[] = [];
let clientes: Cliente[] = [];
let vendedores: Vendedor[] = [];
let searchTerm = "";
let useMockData = false;

const MOCK_CLIENTES: Cliente[] = [
  { codcli: "ALFKI", nombre: "Alfreds Futterkiste" },
  { codcli: "ANATR", nombre: "Ana Trujillo Emparedados" },
  { codcli: "BERGS", nombre: "Berglunds snabbkop" },
];

const MOCK_VENDEDORES: Vendedor[] = [
  { codven: "1", nombre: "Nancy Davolio" },
  { codven: "2", nombre: "Andrew Fuller" },
  { codven: "3", nombre: "Janet Leverling" },
];

const MOCK_FACTURAS: Factura[] = [
  { codfac: "1001", fecha: "2026-01-12", iva: 21, codcli: "ALFKI", codven: "1" },
  { codfac: "1002", fecha: "2026-02-03", iva: 10, codcli: "ANATR", codven: "2" },
  { codfac: "1003", fecha: "2026-03-20", iva: 21, codcli: "BERGS", codven: "3" },
];

const tableBody = document.querySelector("#tabla-body") as HTMLTableSectionElement;
const addButton = document.querySelector("#btn-nueva") as HTMLButtonElement;
const searchInput = document.querySelector("#search-input") as HTMLInputElement;
const cerrarButton = document.querySelector("#btn-cerrar") as HTMLButtonElement;
const formulario = document.querySelector("#factura-modal") as HTMLDivElement;
const formularioFactura = document.querySelector("#factura-form") as HTMLFormElement;
const codfacInput = document.querySelector("#codfac") as HTMLInputElement;
const fechaInput = document.querySelector("#fecha") as HTMLInputElement;
const ivaInput = document.querySelector("#iva") as HTMLInputElement;
const clienteSelect = document.querySelector("#selCli") as HTMLSelectElement;
const vendedorSelect = document.querySelector("#selVen") as HTMLSelectElement;
const prevPageButton = document.querySelector("#pag-prev") as HTMLButtonElement;
const nextPageButton = document.querySelector("#pag-next") as HTMLButtonElement;
const pageInfo = document.querySelector("#pag-info") as HTMLSpanElement;
const spinner = document.querySelector("#spinner") as HTMLDivElement;

function activarModoMock(error: unknown): void {
  if (useMockData) {
    return;
  }
  useMockData = true;
  console.warn("API no disponible, activando modo mock.", error);
}

document.addEventListener("DOMContentLoaded", async () => {
  // Gestion spinner
  const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  function mostrarSpinner(): void {
    spinner.classList.remove("hidden");
  }
  function ocultarSpinner(): void {
    spinner.classList.add("hidden");
  }
  // Boton Nueva factura
  addButton.onclick = () => {
    formularioFactura.reset();
    codfacInput.value = "";
    formulario.classList.remove("hidden");
  };
  // Boton cerrar formulario
  cerrarButton.onclick = () => {
    formulario.classList.add("hidden");
  };
  // Guardar factura (tanto para nueva como para editar)
  formularioFactura.onsubmit = async (e) => {
    e.preventDefault();
    await guardarFactura();
    formulario.classList.add("hidden");
    await cargarFacturas();
  };
  // [Paginación]
  prevPageButton.onclick = () => {
    if (currentPage > 1) {
      currentPage -= 1;
      pintarTabla();
    }
  };
  // [Filtro]
  searchInput.oninput = () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    currentPage = 1;
    pintarTabla();
  };

  // [Paginación]
  nextPageButton.onclick = () => {
    const totalPages = Math.ceil(getFilteredFacturas().length / pageSize);
    if (currentPage < totalPages) {
      currentPage += 1;
      pintarTabla();
    }
  };
  
  mostrarSpinner();
  await delay(1000);
  // Await para cargar datos de clientes, vendedores y facturas
  await cargarClientes();
  await cargarVendedores();
  await cargarFacturas();
  ocultarSpinner();
});

// GET /facturas (CRUD)
async function cargarFacturas(): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/orders`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    facturas = (await response.json()) as Factura[];
  } catch (error) {
    activarModoMock(error);
    facturas = [...MOCK_FACTURAS];
  }
  // Ordenar facturas por código (codfac) de menor a mayor
  for (let i = 0; i < facturas.length; i += 1) {
    for (let j = i + 1; j < facturas.length; j += 1) {
      const a = Number(facturas[i].codfac || 0);
      const b = Number(facturas[j].codfac || 0);
      if (b < a) {
        const tmp = facturas[i];
        facturas[i] = facturas[j];
        facturas[j] = tmp;
      }
    }
  }
  currentPage = 1;
  pintarTabla();
}
// GET /clientes (CRUD)
async function cargarClientes(): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/clientes`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    clientes = (await response.json()) as Cliente[];
  } catch (error) {
    activarModoMock(error);
    clientes = [...MOCK_CLIENTES];
  }
  clienteSelect.innerHTML = clientes
    .map((c) => `<option value="${c.codcli}">${c.nombre}</option>`)
    .join("");
}

// GET /vendedores (CRUD)
async function cargarVendedores(): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/vendedores`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    vendedores = (await response.json()) as Vendedor[];
  } catch (error) {
    activarModoMock(error);
    vendedores = [...MOCK_VENDEDORES];
  }
  vendedorSelect.innerHTML = vendedores
    .map((v) => `<option value="${v.codven}">${v.nombre}</option>`)
    .join("");
}

function getFilteredFacturas(): Factura[] {
  if (!searchTerm) {
    return facturas;
  }
  return facturas.filter((f) => {
    const cli = clientes.find((c) => c.codcli === f.codcli)?.nombre || "";
    const ven = vendedores.find((v) => v.codven === f.codven)?.nombre || "";
    const combined = `${f.codfac ?? ""} ${f.fecha} ${f.iva ?? ""} ${cli} ${ven}`.toLowerCase();
    return combined.includes(searchTerm);
  });
}

function pintarTabla(): void {
  tableBody.innerHTML = "";

  const filteredFacturas = getFilteredFacturas();
  let totalPages = Math.ceil(filteredFacturas.length / pageSize);
  if (totalPages < 1) {
    totalPages = 1;
  }
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * pageSize;
  const pageFacturas = filteredFacturas.slice(start, start + pageSize);

  for (const f of pageFacturas) {
    const row = document.createElement("tr");
    let nombreCli = "";
    let nombreVen = "";
    // Para mostrar nombre cliente en vez de código
    if (f.codcli) {
      for (let i = 0; i < clientes.length; i += 1) {
        if (clientes[i].codcli === f.codcli) {
          nombreCli = clientes[i].nombre;
          i = clientes.length;
        }
      }
    }
    // Para mostrar nombre vendedor en vez de código
    if (f.codven) {
      for (let i = 0; i < vendedores.length; i += 1) {
        if (vendedores[i].codven === f.codven) {
          nombreVen = vendedores[i].nombre;
          i = vendedores.length;
        }
      }
    }
    row.innerHTML = `
      <td>${f.codfac || ""}</td>
      <td>${f.fecha || ""}</td>
      <td>${nombreCli}</td>
      <td>${nombreVen}</td>
      <td>${f.iva}%</td>
      <td>
        <button class="edit-btn">Editar</button>
        <button class="delete-btn">Borrar</button>
      </td>
    `;
    //SE PUEDE HACER ASI PERO NOSE SI DEEJARA EL ALBERT. 
    //<td>${clientes.find((c) => c.codcli === f.codcli)?.nombre}</td>
    //<td>${vendedores.find((v) => v.codven === f.codven)?.nombre}</td>
    const editBtn = row.querySelector(".edit-btn") as HTMLButtonElement;
    const deleteBtn = row.querySelector(".delete-btn") as HTMLButtonElement;

    // Modificar factura
    editBtn.addEventListener("click", () => editarFactura(f));
    
    // Borrar factura
    deleteBtn.addEventListener("click", async () => {
      if (!f.codfac) {
        return;
      }
      await borrarFactura(f.codfac);
      await cargarFacturas();
    });

    tableBody.appendChild(row);
  }

  pageInfo.textContent = `Pagina ${currentPage} de ${totalPages}`;
  prevPageButton.disabled = currentPage === 1;
  nextPageButton.disabled = currentPage === totalPages;
}

// POST o PUT /facturas (CRUD)
async function guardarFactura(): Promise<void> {
  const factura: Factura = {
    fecha: fechaInput.value,
    iva: Number(ivaInput.value),
    codcli: clienteSelect.value,
    codven: vendedorSelect.value,
  };

  const id = codfacInput.value ? String(codfacInput.value) : "";
  if (useMockData) {
    if (id) {
      const idx = facturas.findIndex((f) => f.codfac === id);
      if (idx >= 0) {
        facturas[idx] = { ...facturas[idx], ...factura, codfac: id };
      }
    } else {
      const maxId = facturas.reduce((acc, f) => Math.max(acc, Number(f.codfac || 0)), 1000);
      facturas.push({ ...factura, codfac: String(maxId + 1) });
    }
    return;
  }

  const url = id ? `${API_BASE}/orders/${id}` : `${API_BASE}/orders`;
  const method = id ? "PUT" : "POST";

  await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(factura),
  });
}

// DELETE /facturas (CRUD)
async function borrarFactura(id: string): Promise<void> {
  if (useMockData) {
    facturas = facturas.filter((f) => f.codfac !== id);
    return;
  }

  await fetch(`${API_BASE}/orders/${id}`, {
    method: "DELETE",
  });
}

function editarFactura(f: Factura): void {
  if (!f.codfac) {
    return;
  }
  codfacInput.value = String(f.codfac);
  fechaInput.value = f.fecha || "";
  ivaInput.value = String(f.iva);
  if (f.codcli) {
    clienteSelect.value = String(f.codcli);
  }
  if (f.codven) {
    vendedorSelect.value = String(f.codven);
  }
  formulario.classList.remove("hidden");
}