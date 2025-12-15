const BASE_URL = "http://127.0.0.1:8000/api";

// GET
export const getPemesanan = async () => {
  const res = await fetch(`${BASE_URL}/pemesanan`);
  return res.json();
};

// POST
export const addPemesanan = async (data) => {
  const res = await fetch(`${BASE_URL}/pemesanan`, {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      pelanggan_id: Number(data.pelanggan_id),
      titik_jemput: data.titik_jemput,
      titik_tujuan: data.titik_tujuan,
      jarak_km: Number(data.jarak_km),
      tarif: Number(data.tarif),
      status: "menunggu",
    }),
  });
  return res.json();
};

// PUT
export const updatePemesanan = async (id, data) => {
  const res = await fetch(`${BASE_URL}/pemesanan/${id}`, {
    method: "PUT",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      status: "menunggu",
    }),
  });
  return res.json();
};

// DELETE
export const deletePemesanan = async (id) => {
  await fetch(`${BASE_URL}/pemesanan/${id}`, {
    method: "DELETE",
  });
};
