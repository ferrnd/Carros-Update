import dados from "../models/dados.js";

const { carros } = dados;

const getAllCarros = (req, res) => {
  let resultado = carros;

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
};

const getCarrosById = (req, res) => {
  let id = req.params.id;
  id = parseInt(id);
  const carro = carros.find((carro) => carro.id === id);

  if (carros) {
    res.status(200).json(carro);
  } else {
     return res.status(404).json({ 
      success: false,
      message: `Carro com id ${id} não encontrado`, 
    });
  }
};

const createCarros = (req, res) => {
  const { nome, modelo, ano, cor, qtdeVitorias } = req.body;

  if (!nome) {
    return res.status(400).json({
      success: false,
      message: "Nome do carro é obrigatório.",
    });
  }

  const novoCarro = {
    id: carros.length + 1,
    nome: nome,
    modelo: modelo,
    ano: ano,
    cor: cor,
    qtdeVitorias: qtdeVitorias,
  };

  carros.push(novoCarro);

  res.status(200).json({
    success: true,
    message: "Carro construído com sucesso",
    carro: novoCarro,
  });
};

const deleteCarros = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "Id do carro não válido",
    });
  }

  const carroParaRemover = carros.find((i) => i.id === id);

  if (!carroParaRemover) {
    return res.status(404).json({
      success: false,
      message: `Carro com o id ${id} não existe`,
    });
  }

  const carrosFiltrados = carros.filter((carros) => carros.id != id);

  carros.splice(0, carros.length, ...carrosFiltrados);

  res.status(200).json({
    success: true,
    message: `Carro com id ${id} foi destruído com sucesso`,
  });
};

const updateCarro = (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, modelo, ano, cor, qtdeVitorias } = req.body;
  const idParaEditar = id;

  if (isNaN(idParaEditar)) {
    return res.status(400).json({
      success: false,
      message: "O id deve ser um número válido.",
    });
  }

  const carroExiste = carros.find((carro) => carro.id === idParaEditar);
  if (!carroExiste) {
    return res.status(404).json({
      success: false,
      mesage: `O carro com o id ${idParaEditar} não existe`,
    });
  }

  const carroAualizados = carros.map((carros) =>
    carros.id === idParaEditar
      ? {
          ...carros,
          ...(nome && { nome }),
          ...(modelo && { modelo }),
          ...(ano && { ano: parseInt(ano) }),
          ...(cor && { cor }),
          ...(qtdeVitorias && { qtdeVitorias }),
        }
      : carros
  );

  carros.splice(0, carros.length, ...carroAualizados);
  const carroEditado = carros.find((carro) => carro.id === idParaEditar);
  res.status(200).json({
    success: true,
    message: "Dados do carro aualizados com sucesso.",
    carro: carroEditado,
  });
};

export { getAllCarros, getCarrosById, createCarros, deleteCarros, updateCarro };
