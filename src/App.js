import { useEffect, useState } from "react";
import "./App.css";
import {
  getPemesanan,
  addPemesanan,
  updatePemesanan,
  deletePemesanan
} from "./api";

function App() {
  const [step, setStep] = useState(1);
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    pelanggan_id: "",
    titik_jemput: "",
    titik_tujuan: "",
    jarak_km: "",
    tarif: "",
  });

  const loadData = async () => {
    const res = await getPemesanan();
    setList(res);
  };

  useEffect(() => {
    loadData();
  }, []);

  const next = () => setStep(step + 1);

  const save = async () => {
    if (editId) {
      await updatePemesanan(editId, form);
    } else {
      await addPemesanan(form);
    }

    setEditId(null);
    setStep(1);
    setForm({
      pelanggan_id: "",
      titik_jemput: "",
      titik_tujuan: "",
      jarak_km: "",
      tarif: "",
    });
    loadData();
  };

  return (
    <div className="container">
      <h2>🚗 Pemesanan Transportasi</h2>
      <div className="subtitle">Form Pemesanan Taksi Online</div>

      <div className="step">Langkah {step} dari 5</div>

      {step === 1 && (
        <>
          <input placeholder="ID Pelanggan"
            value={form.pelanggan_id}
            onChange={e => setForm({...form, pelanggan_id: e.target.value})}/>
          <button onClick={next}>Lanjut</button>
        </>
      )}

      {step === 2 && (
        <>
          <input placeholder="Titik Jemput"
            value={form.titik_jemput}
            onChange={e => setForm({...form, titik_jemput: e.target.value})}/>
          <button onClick={next}>Lanjut</button>
        </>
      )}

      {step === 3 && (
        <>
          <input placeholder="Titik Tujuan"
            value={form.titik_tujuan}
            onChange={e => setForm({...form, titik_tujuan: e.target.value})}/>
          <button onClick={next}>Lanjut</button>
        </>
      )}

      {step === 4 && (
        <>
          <input placeholder="Jarak (KM)"
            value={form.jarak_km}
            onChange={e => setForm({...form, jarak_km: e.target.value})}/>
          <button onClick={next}>Lanjut</button>
        </>
      )}

      {step === 5 && (
        <>
          <input placeholder="Tarif (Rp)"
            value={form.tarif}
            onChange={e => setForm({...form, tarif: e.target.value})}/>
          <button onClick={save}>
            {editId ? "UPDATE PESANAN" : "SIMPAN PESANAN"}
          </button>
        </>
      )}

      <div className="list">
        {list.map(item => (
          <div className="card" key={item.id}>
            <b>{item.titik_jemput}</b> → {item.titik_tujuan}<br />
            Rp {item.tarif}

            <div className="actions">
              <button className="btn-edit" onClick={() => {
                setEditId(item.id);
                setForm({
                  pelanggan_id: item.pelanggan_id,
                  titik_jemput: item.titik_jemput,
                  titik_tujuan: item.titik_tujuan,
                  jarak_km: item.jarak_km,
                  tarif: item.tarif,
                });
                setStep(1);
              }}>
                ✏️ Edit
              </button>

              <button className="btn-delete" onClick={async () => {
                await deletePemesanan(item.id);
                loadData();
              }}>
                🗑 Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
