import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CetakFaktur = forwardRef((props, ref) => {
  const printRef = useRef();
  const [data, setData] = useState({});

  const handleDownloadPDF = async (pdfData) => {
    setData(pdfData || {});
    setTimeout(async () => {
      const element = printRef.current;
      if (!element) return;

      try {
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Faktur_${pdfData?.no_faktur || 'BPS'}.pdf`);
      } catch (error) {
        console.error('Error generating PDF:', error);
      }
    }, 100);
  };

  useImperativeHandle(ref, () => ({
    handleDownloadPDF,
    downloadPDF: handleDownloadPDF
  }));

  const formatCurrency = (value) => {
    if (!value) return '0';
    return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(value);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const currentDate = new Date(data.tanggal_terbit || Date.now());
  const monthNames = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const month = monthNames[currentDate.getMonth()] || "I";
  const year = currentDate.getFullYear() || new Date().getFullYear();

  const printData = {
    no_faktur: data.no_faktur || '-',
    tanggal_terbit: formatDate(data.tanggal_terbit),
    customer: data.customer || '-',
    item: data.item || '-',
    no_po: data.no_po || '-',
    qty: data.qty || '-',
    harga: formatCurrency(data.harga),
    total: formatCurrency(data.total),
    tanggal_bayar: formatDate(data.tanggal_bayar),
    jumlah_bayar: formatCurrency(data.jumlah_bayar),
    sisa_tagihan: formatCurrency(data.sisa_tagihan)
  };

  return (
    <div style={{ position: 'absolute', top: '-10000px', left: '-10000px' }}>
      <div ref={printRef} style={{ width: '210mm', minHeight: '297mm', padding: '15mm 20mm', backgroundColor: '#ffffff', color: '#000000', fontFamily: 'Arial, sans-serif', boxSizing: 'border-box' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
          <div style={{ width: '80px', height: '80px', marginRight: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
              <polygon points="100,30 170,220 30,220" fill="none" stroke="#0052CC" strokeWidth="12" strokeLinejoin="round"/>
              <line x1="100" y1="30" x2="100" y2="150" stroke="#0052CC" strokeWidth="8" strokeLinecap="round"/>
              <polygon points="100,150 130,190 70,190" fill="#0052CC"/>
              <path d="M 70 190 Q 100 210 130 190" stroke="#0052CC" strokeWidth="8" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 style={{ margin: 0, color: '#000080', fontSize: '26px', fontWeight: 'bold' }}>PT. BINTANG PLASTIK SEMPURNA</h1>
            <p style={{ margin: '5px 0', fontSize: '14px', fontStyle: 'italic', fontWeight: 'bold', color: '#000' }}>Spesialis Plastic Injection & Molding</p>
            <p style={{ margin: '2px 0', fontSize: '12px' }}>Jl. Pertamina No.09 Kp. Ciapus RT.002 RW.005 Desa Panongan</p>
            <p style={{ margin: '2px 0', fontSize: '12px' }}>Kecamatan Panongan Kabupaten Tangerang - Banten</p>
            <p style={{ margin: '2px 0', fontSize: '12px' }}>Telp: 021-12345678 | Email: info@bintangplastiksempurna.com</p>
          </div>
        </div>
        <div style={{ borderBottom: '3px solid #003366', marginBottom: '2px' }}></div>
        <div style={{ borderBottom: '1px solid #003366', marginBottom: '20px' }}></div>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', textDecoration: 'underline' }}>FAKTUR</h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>No: {printData.no_faktur}/BPS-FK/{month}/{year}</p>
        </div>

        {/* Data Faktur */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '13px' }}>
          <div style={{ width: '48%' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '4px 10px 4px 0', width: '120px' }}>Tanggal Terbit</td>
                  <td>: {printData.tanggal_terbit}</td>
                </tr>
                <tr>
                  <td style={{ padding: '4px 10px 4px 0' }}>Customer</td>
                  <td>: {printData.customer}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ width: '48%' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '4px 10px 4px 0', width: '100px' }}>Tanggal Bayar</td>
                  <td>: {printData.tanggal_bayar}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Tabel */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#ADD8E6', color: '#000' }}>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'left' }}>Item</th>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'center', width: '10%' }}>No PO</th>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'center', width: '8%' }}>Qty</th>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'right', width: '12%' }}>Harga</th>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'right', width: '12%' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px' }}>{printData.item}</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'center' }}>{printData.no_po}</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'center' }}>{printData.qty}</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'right' }}>Rp {printData.harga}</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'right' }}>Rp {printData.total}</td>
            </tr>
            {Array.from({ length: 3 }).map((_, i) => (
              <tr key={`empty-${i}`}>
                <td style={{ border: '1px solid #000', padding: '8px', height: '24px' }}></td>
                <td style={{ border: '1px solid #000', padding: '8px' }}></td>
                <td style={{ border: '1px solid #000', padding: '8px' }}></td>
                <td style={{ border: '1px solid #000', padding: '8px' }}></td>
                <td style={{ border: '1px solid #000', padding: '8px' }}></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Summary */}
        <div style={{ marginBottom: '20px', fontSize: '13px', textAlign: 'right' }}>
          <table style={{ marginLeft: 'auto', borderCollapse: 'collapse', width: '40%' }}>
            <tbody>
              <tr>
                <td style={{ padding: '4px 20px 4px 0', fontWeight: 'bold' }}>Jumlah Bayar:</td>
                <td style={{ textAlign: 'right', fontWeight: 'bold', borderBottom: '1px solid #000', padding: '4px' }}>Rp {printData.jumlah_bayar}</td>
              </tr>
              <tr>
                <td style={{ padding: '4px 20px 4px 0', fontWeight: 'bold' }}>Sisa Tagihan:</td>
                <td style={{ textAlign: 'right', fontWeight: 'bold', padding: '4px' }}>Rp {printData.sisa_tagihan}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ margin: '0 0 60px 0', fontWeight: 'bold' }}>Hormat Kami,</p>
          <div style={{ width: '200px', margin: '0 auto', borderBottom: '1px solid #000' }}></div>
        </div>
      </div>
    </div>
  );
});

export default CetakFaktur;
