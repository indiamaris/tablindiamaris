export interface ClaimData {
  id: string;
  parentClaimId: string;
  type: string;
  position: {
    x: number;
    y: number;
  };
  data: {
    category: number;
    subcategory: number;
    approverId: string;
    name: string;
    description: string;
  };
  measured: {
    width: number;
    height: number;
  };
  assuranceModelId: string;
  clientId: string;
  minorVersion: number;
  majorVersion: number;
}

export const mockData: ClaimData[] = [
  {
    "id": "9533f5ee-7841-4044-8423-22e9d296e421",
    "parentClaimId": "9533f5ee-7841-4044-8423-22e9d296e421",
    "type": "Claim",
    "position": {
      "x": -104.5,
      "y": -91.0
    },
    "data": {
      "category": 1,
      "subcategory": 7,
      "approverId": "89ed37e9-e85c-41a0-972f-812494ca271f",
      "name": "Initial Claim",
      "description": "The first claim"
    },
    "measured": {
      "width": 128,
      "height": 74
    },
    "assuranceModelId": "3c9e5b2f-df5a-43ab-867b-0455c1041297",
    "clientId": "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
    "minorVersion": 4,
    "majorVersion": 0
  },
  {
    "id": "a53625cd-9989-40d2-bca7-304bacf4ed72",
    "parentClaimId": "9533f5ee-7841-4044-8423-22e9d296e421",
    "type": "Claim",
    "position": {
      "x": -100.87303161621094,
      "y": 143.71458435058594
    },
    "data": {
      "category": 2,
      "subcategory": 20,
      "approverId": "89ed37e9-e85c-41a0-972f-812494ca271f",
      "name": "New Claim 5",
      "description": "New Claim Description"
    },
    "measured": {
      "width": 142,
      "height": 74
    },
    "assuranceModelId": "3c9e5b2f-df5a-43ab-867b-0455c1041297",
    "clientId": "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
    "minorVersion": 4,
    "majorVersion": 0
  },
  {
    "id": "9af9c578-9950-4aa9-973e-916d0c896500",
    "parentClaimId": "a53625cd-9989-40d2-bca7-304bacf4ed72",
    "type": "Claim",
    "position": {
      "x": 208.81747436523438,
      "y": 559.98583984375
    },
    "data": {
      "category": 6,
      "subcategory": 9,
      "approverId": "89ed37e9-e85c-41a0-972f-812494ca271f",
      "name": "New Claim 4",
      "description": "New Claim Description"
    },
    "measured": {
      "width": 173,
      "height": 74
    },
    "assuranceModelId": "3c9e5b2f-df5a-43ab-867b-0455c1041297",
    "clientId": "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
    "minorVersion": 4,
    "majorVersion": 0
  },
  {
    "id": "32e242d6-d5f0-4c34-9a82-bafc83fa7685",
    "parentClaimId": "a53625cd-9989-40d2-bca7-304bacf4ed72",
    "type": "Claim",
    "position": {
      "x": -352.0,
      "y": 516.0
    },
    "data": {
      "category": 2,
      "subcategory": 5,
      "approverId": "89ed37e9-e85c-41a0-972f-812494ca271f",
      "name": "New Claim 2",
      "description": "New Claim Description"
    },
    "measured": {
      "width": 160,
      "height": 74
    },
    "assuranceModelId": "3c9e5b2f-df5a-43ab-867b-0455c1041297",
    "clientId": "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
    "minorVersion": 4,
    "majorVersion": 0
  },
  {
    "id": "85cb9c65-504f-474d-b1cd-d623abe16b14",
    "parentClaimId": "a53625cd-9989-40d2-bca7-304bacf4ed72",
    "type": "Claim",
    "position": {
      "x": -104.5,
      "y": 509.0
    },
    "data": {
      "category": 1,
      "subcategory": 6,
      "approverId": "89ed37e9-e85c-41a0-972f-812494ca271f",
      "name": "New Claim 3",
      "description": "New Claim Description"
    },
    "measured": {
      "width": 142,
      "height": 74
    },
    "assuranceModelId": "3c9e5b2f-df5a-43ab-867b-0455c1041297",
    "clientId": "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
    "minorVersion": 4,
    "majorVersion": 0
  }
];

// Generate additional mock data to have more rows for better table demonstrations
export const generateExtendedMockData = (count: number = 50): ClaimData[] => {
  const baseData = [...mockData];
  const categories = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const subcategories = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const types = ["Claim", "SubClaim", "Evidence", "Document", "Review"];
  
  for (let i = 0; i < count; i++) {
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomSubcategory = subcategories[Math.floor(Math.random() * subcategories.length)];
    const randomType = types[Math.floor(Math.random() * types.length)];
    
    baseData.push({
      id: `generated-${i}-${Math.random().toString(36).substr(2, 9)}`,
      parentClaimId: i % 3 === 0 ? mockData[0].id : mockData[1].id,
      type: randomType,
      position: {
        x: Math.random() * 1000 - 500,
        y: Math.random() * 1000 - 500
      },
      data: {
        category: randomCategory,
        subcategory: randomSubcategory,
        approverId: "89ed37e9-e85c-41a0-972f-812494ca271f",
        name: `Generated Claim ${i + 1}`,
        description: `This is a generated claim description for item ${i + 1}`
      },
      measured: {
        width: 120 + Math.random() * 100,
        height: 60 + Math.random() * 40
      },
      assuranceModelId: "3c9e5b2f-df5a-43ab-867b-0455c1041297",
      clientId: "01ba2a7f-cd2f-4954-b43f-a5aa782dc386",
      minorVersion: Math.floor(Math.random() * 10),
      majorVersion: Math.floor(Math.random() * 3)
    });
  }
  
  return baseData;
};

// Tree-specific types and generators
export interface TreeNode extends ClaimData {
  subRows?: TreeNode[];
}

// Generate deeply nested hierarchical data with varied branching
// levels: depth of the tree (e.g., 22)
// minBreadth/maxBreadth: range of children per node to create variety
export const generateDeepTreeData = (
  levels: number = 22,
  minBreadth: number = 1,
  maxBreadth: number = 3
): TreeNode[] => {
  const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
  const safeMin = clamp(Math.floor(minBreadth), 0, 2);
  const safeMax = clamp(Math.floor(maxBreadth), safeMin, 3);

  const randomBetween = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));

  const makeId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

  const makeLeaf = (level: number, idx: number, parentId: string | null): TreeNode => {
    const base = mockData[idx % mockData.length];
    const id = makeId(`lvl${level}-${idx}`);
    return {
      id,
      parentClaimId: parentId ?? id,
      type: level % 3 === 0 ? 'Document' : level % 2 === 0 ? 'SubClaim' : 'Claim',
      position: {
        x: (base?.position?.x ?? 0) + Math.random() * 50 - 25,
        y: (base?.position?.y ?? 0) + Math.random() * 50 - 25,
      },
      data: {
        category: ((base?.data?.category ?? 1) + level + idx) % 10 || 1,
        subcategory: ((base?.data?.subcategory ?? 1) + level + idx) % 20 || 1,
        approverId: base?.data?.approverId ?? '89ed37e9-e85c-41a0-972f-812494ca271f',
        name: `Level ${level} • Node ${idx + 1}`,
        description: `Node at level ${level} with index ${idx + 1}`,
      },
      measured: {
        width: 120 + (level % 3) * 5,
        height: 60 + (level % 2) * 3,
      },
      assuranceModelId: base?.assuranceModelId ?? '3c9e5b2f-df5a-43ab-867b-0455c1041297',
      clientId: base?.clientId ?? '01ba2a7f-cd2f-4954-b43f-a5aa782dc386',
      minorVersion: (base?.minorVersion ?? 0) + (level % 5),
      majorVersion: (base?.majorVersion ?? 0) + Math.floor(level / 10),
    };
  };

  const buildLevel = (level: number, count: number, parentId: string | null): TreeNode[] => {
    const nodes: TreeNode[] = [];
    
    // Limitar o número total de nós para evitar problemas de performance
    if (level > levels) return nodes;
    
    for (let i = 0; i < count; i++) {
      const node = makeLeaf(level, i, parentId);
      
      // Criar filhos apenas se não exceder o limite de níveis
      if (level < levels) {
        const breadth = randomBetween(safeMin, safeMax);
        const children = buildLevel(level + 1, breadth, node.id);
        if (children.length > 0) {
          node.subRows = children;
        }
      }
      
      nodes.push(node);
    }
    return nodes;
  };

  // Root breadth também limitado para evitar muitos nós na raiz
  const rootBreadth = randomBetween(1, 2);
  return buildLevel(1, rootBreadth, null);
};
