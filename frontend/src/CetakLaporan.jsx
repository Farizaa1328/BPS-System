import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CetakLaporan = forwardRef((props, ref) => {
  const printRef = useRef();
  const [reportData, setReportData] = useState({ data: [], menu: '', fields: [], period: '' });

  const handleDownloadPDF = async (payload) => {
    setReportData(payload);
    
    // We need to wait for state to update and render
    setTimeout(async () => {
      const element = printRef.current;
      if (!element) return;

      try {
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL('image/png');
        
        // A4 Portrait dimensions in mm
        const pdf = new jsPDF('l', 'mm', 'a4'); // 'l' for landscape since reports usually have many columns
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Laporan_${payload.menu}_${payload.period.replace(/\s+/g, '_')}.pdf`);
      } catch (error) {
        console.error('Error generating PDF:', error);
      }
    }, 500); // slightly longer delay for rendering a larger table
  };

  useImperativeHandle(ref, () => ({
    downloadPDF: handleDownloadPDF
  }));

  const { data, menu, fields, period } = reportData;

  // Filter fields to avoid rendering too many columns if not needed, 
  // but for generic, we render all provided fields.
  
  if (!data || data.length === 0) {
      return <div style={{ display: 'none' }}></div>;
  }

  return (
    <div style={{ position: 'absolute', top: '-10000px', left: '-10000px' }}>
      {/* A4 Landscape Container for PDF generation */}
      <div 
        ref={printRef}
        style={{
          width: '297mm', // Landscape A4 width
          minHeight: '210mm', // Landscape A4 height
          padding: '15mm 20mm',
          backgroundColor: '#ffffff',
          color: '#000000',
          fontFamily: 'Arial, sans-serif',
          boxSizing: 'border-box'
        }}
      >
        {/* Kop Surat */}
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
        
        {/* Garis Pemisah (Ganda tebal-tipis) */}
        <div style={{ borderBottom: '3px solid #003366', marginBottom: '2px' }}></div>
        <div style={{ borderBottom: '1px solid #003366', marginBottom: '20px' }}></div>

        {/* Header Dokumen */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', textDecoration: 'underline', textTransform: 'uppercase' }}>LAPORAN {menu}</h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>Periode: {period}</p>
        </div>

        {/* Tabel Data */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', fontSize: '12px' }}>
          <thead>
            <tr style={{ backgroundColor: '#ADD8E6', color: '#000' }}>
              <th style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }}>No</th>
              {fields.map((field, i) => (
                <th key={i} style={{ border: '1px solid #000', padding: '6px', textAlign: 'left' }}>{field.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td style={{ border: '1px solid #000', padding: '6px', textAlign: 'center' }}>{index + 1}</td>
                {fields.map((field, i) => (
                  <td key={i} style={{ border: '1px solid #000', padding: '6px' }}>
                    {item[field.name] !== null && item[field.name] !== undefined && item[field.name] !== "" ? String(item[field.name]) : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer & Tanda Tangan */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '14px', marginTop: '40px', textAlign: 'center' }}>
          <div style={{ width: '30%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <p style={{ margin: '0 0 80px 0' }}>Tangerang, {new Date().toLocaleDateString('id-ID')}<br/>Mengetahui,</p>
            <div style={{ width: '80%', borderBottom: '1px solid #000' }}></div>
            <p style={{ margin: '5px 0 0 0' }}>( Direktur / Pimpinan )</p>
          </div>
        </div>

      </div>
    </div>
  );
});

export default CetakLaporan;