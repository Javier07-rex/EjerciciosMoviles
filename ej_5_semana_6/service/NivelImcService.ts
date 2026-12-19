import { NivelImc } from "../model/NivelImc";
import  icmJson  from "../data/imc.json"
import { Alert } from "react-native";

export const NIVELES_IMC:NivelImc[] = icmJson

export function getNivel(imc: number): NivelImc {
  const nivel = [...NIVELES_IMC]
    .sort((a, b) => b.extremoInferior - a.extremoInferior)
    .find(n => imc >= n.extremoInferior)
  if (!nivel) {
    throw  Alert.alert('Nivel de IMC no encontrado')
  }
  return nivel
}