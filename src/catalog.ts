import { Catalog } from './types';

export const CATALOG: Catalog = {
  series: [
    {
      id: 'twd_chronicles',
      titulo: 'The Walking Dead: Crônicas',
      descricao: 'Decisões brutais em um mundo dominado pelos mortos. Até onde você irá para proteger os seus?',
      temporadas: [
        {
          numero: 1,
          episodios: [
            {
              id: 'alexandria',
              titulo: 'Zona Segura em Chamas',
              descricao: 'Os muros de Alexandria caíram. Rick precisa liderar o grupo em meio a uma horda interminável e traições internas.',
              arquivo: 'ep_alexandria',
              theme: 'alexandria'
            },
            {
              id: 'hilltop',
              titulo: 'O Sussurro da Morte',
              descricao: 'Daryl e Maggie enfrentam uma nova ameaça que se esconde entre os mortos. O perigo nunca foi tão silencioso.',
              arquivo: 'ep_hilltop',
              theme: 'hilltop'
            },
            {
              id: 'negan',
              titulo: 'Misericórdia vs Vingança',
              descricao: 'O confronto final contra Negan. Rick deve decidir se o futuro será construído com sangue ou com perdão.',
              arquivo: 'ep_negan',
              theme: 'negan'
            }
          ]
        }
      ]
    }
  ]
};
