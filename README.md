# Graph Labeling Visualization App

Interactive web application untuk mempelajari berbagai jenis pelabelan graf dengan visualisasi real-time dan validasi otomatis.

## Features

- **9 Jenis Pelabelan Graf**:
  - Vertex Labeling
  - Edge Labeling
  - Total Labeling
  - Sum Labeling
  - Magic Labeling
  - Irregular Labeling
  - Distance Labeling
  - Graceful Labeling
  - Harmonious Labeling

- **Interactive Canvas**:
  - Add Node: Klik canvas untuk tambah node
  - Add Edge: Klik dua node untuk buat edge
  - Drag node untuk reposisi

- **Auto Generate**:
  - Complete Graph
  - Cycle Graph
  - Path Graph
  - Star Graph
  - Bipartite Graph
  - Tree Graph
  - Random Graph

- **Auto Labeling**: Sistem otomatis assign label sesuai jenis pelabelan
- **Real-time Validation**: Validasi otomatis dengan highlight error
- **Animated Explanations**: Framer Motion untuk visual feedback

## Installation

```bash
# Extract zip file
unzip graph-labeling.zip
cd graph-labeling

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Usage

1. **Generate Graph**: Klik tombol "Generate" → Pilih tipe graf dan jumlah node
2. **Manual Mode**: 
   - Mode "Add Node": Klik canvas untuk tambah node
   - Mode "Add Edge": Klik 2 node untuk hubungkan dengan edge
3. **Auto Label**: Klik "Auto Label" untuk assign label otomatis
4. **Switch Labeling Type**: Klik tipe pelabelan di toolbar atas
5. **Validation**: Panel bawah menampilkan hasil validasi real-time

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand

## Project Structure

```
/app
  page.tsx              # Main page (pure imports)
  globals.css
  
/components
  /canvas
    GraphCanvas.tsx     # Interactive SVG canvas
  /toolbar
    TopToolbar.tsx      # Controls dan labeling selector
  /panel
    ExplanationPanel.tsx # Validation results
  /dialog
    GenerateDialog.tsx  # Graph generator dialog
    
/store
  graphStore.ts         # Zustand - graph state
  labelingStore.ts      # Zustand - labeling & validation
  
/engine
  graphGenerator.ts     # Graph generation algorithms
  labelGenerator.ts     # Auto labeling logic
  validators.ts         # Validation engines
  
/hooks
  useValidation.ts      # Real-time validation hook
  
/types
  graph.ts              # TypeScript types
```

## License

MIT
