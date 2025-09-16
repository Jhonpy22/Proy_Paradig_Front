import type {
  CreateAbonado,
  Abonado,
  DeleteAbonado,
  UpdateAbonado,
} from "../Interfaces/abonados.interface";
import axios from "axios";
import api from "../../../api/apiConfig";

export async function createAbonado({
  nombre,
  cedula,
  numero_plano,
  telefono,
  nis,
  acueducto,
}: CreateAbonado) {
  const { data } = await api.post("/abonado", {
    nombre,
    cedula,
    numero_plano,
    telefono,
    nis,
    acueducto,
  });
  return data.abonado;
}

export async function getAbonados() {
  await new Promise((resolve) => setTimeout(resolve, 1000)); //creo que simula el tiempo de espera
  const { data } = await abonado.get("/abonado");
  return data;
}

//export async function deleteAbonado(nis_eliminado: DeleteAbonado) {
export async function deleteAbonado(nis_eliminado: number) {
  const { data } = await abonado.delete(`/abonado/${nis_eliminado}`);
  return data;
}

export async function updateAbonado(abonadoData: UpdateAbonado) {
  const { data } = await abonado.put(
    `/abonado/${abonadoData.nis}`,
    abonadoData
  );
  return data;
}
