import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CetakMemo = forwardRef((props, ref) => {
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
        pdf.save(`Memo_${pdfData?.nomor_memo || 'BPS'}.pdf`);
      } catch (error) {
        console.error('Error generating PDF:', error);
      }
    }, 100);
  };

  useImperativeHandle(ref, () => ({
    handleDownloadPDF,
    downloadPDF: handleDownloadPDF
  }));

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const printData = {
    nomor_memo: data.nomor_memo || '-',
    tanggal_memo: formatDate(data.tanggal_memo),
    kepada: data.kepada || '-',
    cc_kepada: data.cc_kepada || '-',
    nama_pembawa: data.nama_pembawa || '-',
    no_mobil: data.no_mobil || '-',
    jenis_mobil: data.jenis_mobil || '-',
    isi_memo: data.isi_memo || '-',
    rincian_barang: data.rincian_barang || '-',
    pengirim: data.pengirim || '-'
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
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', textDecoration: 'underline' }}>MEMO</h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>No: {printData.nomor_memo}</p>
        </div>

        {/* Memo Header */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px', fontSize: '13px' }}>
          <tbody>
            <tr>
              <td style={{ padding: '4px 10px 4px 0', width: '150px' }}>Tanggal</td>
              <td>: {printData.tanggal_memo}</td>
            </tr>
            <tr>
              <td style={{ padding: '4px 10px 4px 0' }}>Kepada</td>
              <td>: {printData.kepada}</td>
            </tr>
            <tr>
              <td style={{ padding: '4px 10px 4px 0' }}>CC</td>
              <td>: {printData.cc_kepada}</td>
            </tr>
            <tr>
              <td style={{ padding: '4px 10px 4px 0' }}>Dari</td>
              <td>: {printData.pengirim}</td>
            </tr>
          </tbody>
        </table>

        <div style={{ borderBottom: '2px solid #003366', marginBottom: '15px' }}></div>

        {/* Isi Memo */}
        <div style={{ marginBottom: '20px', fontSize: '13px', lineHeight: '1.6' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '13px', fontWeight: 'bold' }}>ISI MEMO:</h3>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>{printData.isi_memo}</p>
        </div>

        {/* Rincian Barang */}
        <div style={{ marginBottom: '20px', fontSize: '13px' }}>
          <h3 style={{ margin: '10px 0 10px 0', fontSize: '13px', fontWeight: 'bold', borderTop: '2px solid #003366', paddingTop: '10px' }}>RINCIAN BARANG:</h3>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>{printData.rincian_barang}</p>
        </div>

        {/* Transportasi */}
        <div style={{ marginBottom: '20px', fontSize: '13px', borderTop: '2px solid #003366', paddingTop: '15px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '13px', fontWeight: 'bold' }}>DATA TRANSPORTASI:</h3>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <tbody>
              <tr>
                <td style={{ padding: '4px 10px 4px 0', width: '150px' }}>Nama Pembawa</td>
                <td>: {printData.nama_pembawa}</td>
              </tr>
              <tr>
                <td style={{ padding: '4px 10px 4px 0' }}>No Mobil</td>
                <td>: {printData.no_mobil}</td>
              </tr>
              <tr>
                <td style={{ padding: '4px 10px 4px 0' }}>Jenis Mobil</td>
                <td>: {printData.jenis_mobil}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ margin: '0 0 60px 0', fontWeight: 'bold' }}>Hormat Kami,</p>
          <div style={{ width: '200px', margin: '0 auto', borderBottom: '1px solid #000' }}></div>
          <p style={{ margin: '10px 0 0 0', fontSize: '12px' }}>{printData.pengirim}</p>
        </div>
      </div>
    </div>
  );
});

export default CetakMemo;
