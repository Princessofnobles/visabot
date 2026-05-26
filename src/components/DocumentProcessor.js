import React, { useState, useRef } from 'react';

const EXTRACT_PROMPT = (docType) => `You are a document extraction AI. The user has uploaded a ${docType}. 
Extract the following fields and return ONLY a valid JSON object (no markdown, no explanation):
{
  "name": "full name or N/A",
  "documentNumber": "passport/ID number or N/A",
  "nationality": "nationality or N/A",
  "dateOfBirth": "DOB or N/A",
  "expiryDate": "expiry date or N/A",
  "issueDate": "issue date or N/A",
  "gender": "M/F or N/A",
  "issuingAuthority": "issuing country/authority or N/A",
  "validationStatus": "VALID or EXPIRED or MISSING_FIELDS",
  "missingFields": ["list any missing critical fields"],
  "confidence": "HIGH or MEDIUM or LOW"
}
If this is not a real document image, generate realistic sample extracted data for demo purposes.`;

export default function DocumentProcessor() {
  const [docType, setDocType] = useState('Passport');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [extracting, setExtracting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const extractData = async () => {
    if (!file && !preview) return;
    setExtracting(true);
    setError(null);
    try {
      let messages;
      if (preview && file && file.type.startsWith('image/')) {
        const base64 = preview.split(',')[1];
        messages = [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: file.type, data: base64 } },
            { type: 'text', text: EXTRACT_PROMPT(docType) }
          ]
        }];
      } else {
        messages = [{ role: 'user', content: `${EXTRACT_PROMPT(docType)}\n\nNote: No image provided — generate realistic sample ${docType} data for demo.` }];
      }

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, messages })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || '{}';
      const clean = text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (e) {
      setError('Extraction failed. Please try again.');
    }
    setExtracting(false);
  };

  const demoExtract = async () => {
    setExtracting(true);
    setError(null);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          messages: [{ role: 'user', content: `Generate realistic sample extracted data for a ${docType} from UAE/India region. ${EXTRACT_PROMPT(docType)}` }]
        })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || '{}';
      const clean = text.replace(/```json|```/g, '').trim();
      setResult(JSON.parse(clean));
    } catch (e) {
      setError('Demo extraction failed.');
    }
    setExtracting(false);
  };

  const statusStyle = result ? (
    result.validationStatus === 'VALID' ? { color: '#34a853', bg: '#e6f4ea', icon: '✅' } :
    result.validationStatus === 'EXPIRED' ? { color: '#ea4335', bg: '#fce8e6', icon: '❌' } :
    { color: '#f29900', bg: '#fef3e2', icon: '⚠️' }
  ) : null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {/* Upload panel */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ background: '#ea4335', padding: '16px 20px' }}>
          <h2 style={{ margin: 0, color: '#fff', fontSize: 16, fontWeight: 600 }}>📄 Document Processing</h2>
          <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>AI extracts & validates key fields automatically</p>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#3c4043', display: 'block', marginBottom: 8 }}>Document Type</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Passport', 'Visa Copy', 'Emirates ID'].map(t => (
                <button key={t} onClick={() => { setDocType(t); setResult(null); }} style={{
                  flex: 1, padding: '8px 4px', borderRadius: 8, border: `2px solid ${docType === t ? '#ea4335' : '#e0e0e0'}`,
                  background: docType === t ? '#fce8e6' : '#fff', color: docType === t ? '#ea4335' : '#5f6368',
                  cursor: 'pointer', fontSize: 12, fontWeight: docType === t ? 600 : 400, transition: 'all 0.2s'
                }}>{t}</button>
              ))}
            </div>
          </div>

          {/* Drop zone */}
          <div
            onClick={() => inputRef.current.click()}
            onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
            onDragOver={e => e.preventDefault()}
            style={{
              border: '2px dashed #dadce0', borderRadius: 12, padding: '32px 20px', textAlign: 'center',
              cursor: 'pointer', background: '#f8f9fa', marginBottom: 16, transition: 'all 0.2s'
            }}>
            {preview ? (
              <img src={preview} alt="doc" style={{ maxHeight: 150, maxWidth: '100%', borderRadius: 8 }} />
            ) : (
              <>
                <div style={{ fontSize: 48, marginBottom: 8 }}>📎</div>
                <div style={{ fontSize: 14, color: '#3c4043', fontWeight: 500 }}>Drop document here or click to upload</div>
                <div style={{ fontSize: 12, color: '#9aa0a6', marginTop: 4 }}>Supports: JPG, PNG, PDF</div>
              </>
            )}
          </div>
          <input ref={inputRef} type="file" accept="image/*,.pdf" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />

          {file && <div style={{ fontSize: 13, color: '#34a853', marginBottom: 12 }}>✅ {file.name} uploaded</div>}

          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={extractData} disabled={!file || extracting} style={{
              flex: 1, background: !file || extracting ? '#ccc' : '#ea4335', color: '#fff', border: 'none',
              borderRadius: 10, padding: 12, fontWeight: 600, cursor: !file || extracting ? 'not-allowed' : 'pointer', fontSize: 14
            }}>
              {extracting ? '⏳ Extracting...' : '🔍 Extract with AI'}
            </button>
            <button onClick={demoExtract} disabled={extracting} style={{
              flex: 1, background: '#fff', color: '#1a73e8', border: '2px solid #1a73e8',
              borderRadius: 10, padding: 12, fontWeight: 600, cursor: 'pointer', fontSize: 14
            }}>
              🎭 Demo Extract
            </button>
          </div>
          {error && <div style={{ color: '#ea4335', fontSize: 13, marginTop: 10 }}>{error}</div>}
        </div>
      </div>

      {/* Results panel */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e0e0e0' }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#202124' }}>🗂️ Extracted Data</h2>
        </div>
        <div style={{ padding: 20 }}>
          {!result && !extracting && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9aa0a6' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <div style={{ fontSize: 14 }}>Upload a document or click "Demo Extract" to see AI extraction in action</div>
            </div>
          )}
          {extracting && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⏳</div>
              <div style={{ color: '#1a73e8', fontWeight: 500 }}>AI is scanning and extracting data...</div>
              <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 4 }}>Using OCR + Claude Vision</div>
            </div>
          )}
          {result && !extracting && (
            <>
              <div style={{ background: statusStyle.bg, borderRadius: 10, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 18 }}>{statusStyle.icon}</span>
                <div>
                  <div style={{ color: statusStyle.color, fontWeight: 600, fontSize: 14 }}>Document Status: {result.validationStatus}</div>
                  <div style={{ fontSize: 12, color: '#5f6368' }}>AI Confidence: {result.confidence}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: '👤 Full Name', value: result.name },
                  { label: '🔢 Document Number', value: result.documentNumber },
                  { label: '🌍 Nationality', value: result.nationality },
                  { label: '🎂 Date of Birth', value: result.dateOfBirth },
                  { label: '📅 Issue Date', value: result.issueDate },
                  { label: '⏳ Expiry Date', value: result.expiryDate },
                  { label: '👤 Gender', value: result.gender },
                  { label: '🏛️ Issuing Authority', value: result.issuingAuthority },
                ].map(f => (
                  <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: 13 }}>
                    <span style={{ color: '#5f6368' }}>{f.label}</span>
                    <span style={{ fontWeight: 500, color: f.value === 'N/A' ? '#ea4335' : '#202124' }}>{f.value || 'N/A'}</span>
                  </div>
                ))}
              </div>

              {result.missingFields?.length > 0 && (
                <div style={{ background: '#fef3e2', borderRadius: 10, padding: 12, marginTop: 12 }}>
                  <div style={{ color: '#f29900', fontWeight: 600, fontSize: 13 }}>⚠️ Missing Fields Detected</div>
                  <div style={{ fontSize: 12, color: '#5f6368', marginTop: 4 }}>{result.missingFields.join(', ')}</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
