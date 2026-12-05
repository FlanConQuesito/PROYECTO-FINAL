import { Component, HostListener, computed, signal } from '@angular/core';

type RoleId = 'top' | 'jungle' | 'mid' | 'adc' | 'support';
type Difficulty = 'Fácil' | 'Media' | 'Alta';
type RoleFilter = 'all' | RoleId;

interface Champion {
  name: string;
  class: string;
  difficulty: Difficulty;
  reason: string;
  description: string;
  tip: string;
  imageUrl: string;
}

interface Role {
  id: RoleId;
  name: string;
  position: string;
  function: string;
  difficulty: Difficulty;
  playStyle: string;
  champions: Champion[];
}

const champion = (
  name: string,
  className: string,
  difficulty: Difficulty,
  reason: string,
  description: string,
  tip: string,
  splash: string,
): Champion => ({
  name,
  class: className,
  difficulty,
  reason,
  description,
  tip,
  imageUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${splash}_0.jpg`,
});

const ROLES: Role[] = [
  {
    id: 'top', name: 'Top', position: 'Carril superior',
    function: 'Mantén tu línea, gana duelos y conviértete en una amenaza durante las peleas.',
    difficulty: 'Media', playStyle: 'Duelo y resistencia',
    champions: [
      champion('Garen', 'Luchador / Tanque', 'Fácil', 'Su kit directo ayuda a aprender intercambios y supervivencia.', 'Un luchador resistente que puede silenciar, perseguir y rematar a un rival debilitado.', 'Usa la regeneración de su pasiva para recuperarte cuando puedas alejarte del combate.', 'Garen'),
      champion('Darius', 'Luchador', 'Media', 'Premia los intercambios bien calculados y domina duelos prolongados.', 'Un luchador que acumula sangrado con sus ataques y puede ejecutar enemigos con poca vida.', 'Intenta acertar el borde exterior de la Q para curarte y aplica varias marcas antes de usar la definitiva.', 'Darius'),
      champion('Malphite', 'Tanque / Mago', 'Fácil', 'Es resistente y su definitiva ofrece una iniciación clara para el equipo.', 'Un tanque que reduce la velocidad de ataque rival y puede iniciar peleas con un gran salto.', 'Guarda tu definitiva para atrapar a varios rivales o proteger a tus aliados.', 'Malphite'),
    ],
  },
  {
    id: 'jungle', name: 'Jungle', position: 'Jungla',
    function: 'Derrota monstruos neutrales y ayuda a tus líneas con emboscadas y objetivos.',
    difficulty: 'Media', playStyle: 'Recorrido y apoyo al mapa',
    champions: [
      champion('Warwick', 'Luchador / Tanque', 'Fácil', 'Su curación y rastreo de enemigos facilitan aprender la jungla.', 'Un cazador que se cura al atacar y detecta a los enemigos heridos en el mapa.', 'Aprovecha la velocidad de su W para llegar a una línea, pero revisa primero si tus aliados pueden ayudar.', 'Warwick'),
      champion('Amumu', 'Tanque / Mago', 'Fácil', 'Tiene habilidades sencillas y una definitiva útil para iniciar peleas.', 'Un tanque que puede acercarse con su venda y aturdir a varios enemigos a la vez.', 'Busca entrar cuando tus aliados estén cerca para aprovechar la definitiva en equipo.', 'Amumu'),
      champion('Jarvan IV', 'Luchador / Tanque', 'Media', 'Enseña emboscadas, iniciación y coordinación con el equipo.', 'Un luchador móvil que combina su estandarte y su lanza para saltar sobre rivales.', 'La combinación E-Q te permite cruzar terreno y sorprender a una línea.', 'JarvanIV'),
    ],
  },
  {
    id: 'mid', name: 'Mid', position: 'Carril central',
    function: 'Controla el carril central y muévete hacia otras zonas para crear oportunidades.',
    difficulty: 'Media', playStyle: 'Daño mágico y rotaciones',
    champions: [
      champion('Lux', 'Maga / Support', 'Fácil', 'Su alcance permite practicar habilidades y contribuir desde una posición segura.', 'Una maga de largo alcance que inmoviliza rivales y causa daño en línea recta.', 'Lanza la Q cuando el rival tenga poco espacio para esquivarla y combina tus habilidades.', 'Lux'),
      champion('Ahri', 'Maga / Asesina', 'Media', 'Su movilidad ayuda a corregir errores y explorar el mapa.', 'Una maga móvil que encanta a un objetivo y puede reposicionarse durante las peleas.', 'Guarda las cargas de tu definitiva para esquivar habilidades o acercarte con seguridad.', 'Ahri'),
      champion('Annie', 'Maga', 'Fácil', 'Su pasiva enseña a preparar controles antes de iniciar un intercambio.', 'Una maga sencilla cuyo aturdimiento preparado puede cambiar una pelea.', 'Cuenta tus lanzamientos para tener el aturdimiento listo antes de usar la definitiva.', 'Annie'),
    ],
  },
  {
    id: 'adc', name: 'ADC', position: 'Carril inferior',
    function: 'Consigue oro con súbditos y aporta daño constante desde la retaguardia.',
    difficulty: 'Alta', playStyle: 'Daño a distancia y posicionamiento',
    champions: [
      champion('Jinx', 'Tiradora', 'Media', 'Enseña a posicionarse y recompensa participar en eliminaciones.', 'Una tiradora de largo alcance que puede cambiar de arma según la situación.', 'Mantén distancia y cambia a cohetes cuando necesites más alcance o golpear varios objetivos.', 'Jinx'),
      champion('Miss Fortune', 'Tiradora', 'Fácil', 'Su fase de líneas y su definitiva son fáciles de entender y aprovechar.', 'Una tiradora que castiga a enemigos alineados y puede causar mucho daño en área.', 'Busca un ángulo seguro para canalizar la definitiva sin que te interrumpan.', 'MissFortune'),
      champion('Ashe', 'Tiradora / Support', 'Fácil', 'Su utilidad y ralentizaciones ayudan a aprender a vigilar el mapa.', 'Una tiradora que ralentiza con sus ataques y ofrece visión e iniciación a larga distancia.', 'Usa la E para revisar zonas sin visión y apunta la definitiva junto con tu equipo.', 'Ashe'),
    ],
  },
  {
    id: 'support', name: 'Support', position: 'Carril inferior',
    function: 'Protege y habilita a tu equipo con control, curación, visión o iniciación.',
    difficulty: 'Media', playStyle: 'Visión y juego en equipo',
    champions: [
      champion('Leona', 'Tanque / Support', 'Fácil', 'Su resistencia y controles hacen clara su función de iniciar peleas.', 'Una support tanque que puede acercarse a un rival y mantenerlo bajo control.', 'Coordina tu entrada con tu tirador y evita iniciar si está demasiado lejos.', 'Leona'),
      champion('Lulu', 'Maga / Support', 'Media', 'Permite practicar protección, mejoras y lectura de las peleas.', 'Una support que puede proteger a un aliado, ralentizar enemigos o potenciar a un compañero.', 'Elige si usar tus habilidades para proteger al aliado amenazado o frenar al rival que se acerca.', 'Lulu'),
      champion('Nami', 'Maga / Support', 'Media', 'Combina curación, control y mejoras para acompañar a su equipo.', 'Una support de utilidad que cura, ralentiza y puede iniciar una pelea con su ola.', 'La E puede mejorar los ataques de un aliado; coordínala antes de un intercambio.', 'Nami'),
    ],
  },
];

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly section = signal<AppSection>('roles');
  protected readonly catalog = signal<ChampionCatalogItem[]>([]);
  protected readonly catalogLoading = signal(false);
  protected readonly catalogError = signal(false);
  protected readonly roles = ROLES;
  protected readonly filters: { id: RoleFilter; label: string }[] = [
    { id: 'all', label: 'Todos' },
    { id: 'top', label: 'Top' },
    { id: 'jungle', label: 'Jungle' },
    { id: 'mid', label: 'Mid' },
    { id: 'adc', label: 'ADC' },
    { id: 'support', label: 'Support' },
  ];
  protected readonly activeFilter = signal<RoleFilter>('all');
  protected readonly searchTerm = signal('');
  protected readonly selectedChampion = signal<{ role: Role; champion: Champion } | null>(null);
  protected readonly selectedCatalogChampion = signal<ChampionCatalogItem | null>(null);
  protected readonly visibleRoles = computed(() => {
    const filter = this.activeFilter();
    const query = this.searchTerm().trim().toLocaleLowerCase();
    return this.roles.filter((role) => {
      const matchesRole = filter === 'all' || role.id === filter;
      const matchesSearch = !query || role.name.toLocaleLowerCase().includes(query) ||
        role.position.toLocaleLowerCase().includes(query) ||
        role.champions.some((item) => item.name.toLocaleLowerCase().includes(query));
      return matchesRole && matchesSearch;
    });
  });
  protected readonly visibleCatalog = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase();
    return this.catalog().filter((item) => !query || item.name.toLocaleLowerCase().includes(query) || item.title.toLocaleLowerCase().includes(query) || item.tags.some((tag) => tag.toLocaleLowerCase().includes(query)));
  });

  protected async setSection(section: AppSection): Promise<void> {
    this.section.set(section);
    if (section === 'champions' && this.catalog().length === 0 && !this.catalogLoading()) await this.loadCatalog();
  }
  protected setFilter(filter: RoleFilter): void { this.activeFilter.set(filter); }
  protected updateSearch(value: string): void { this.searchTerm.set(value); }
  protected openChampion(role: Role, item: Champion): void { this.selectedChampion.set({ role, champion: item }); }
  protected openCatalogChampion(item: ChampionCatalogItem): void { this.selectedCatalogChampion.set(item); }
  protected closeChampion(): void { this.selectedChampion.set(null); this.selectedCatalogChampion.set(null); }
  protected difficultyLabel(value: number): Difficulty {
    if (value <= 3) return 'Fácil';
    if (value <= 7) return 'Media';
    return 'Alta';
  }

  private async loadCatalog(): Promise<void> {
    this.catalogLoading.set(true);
    this.catalogError.set(false);
    try {
      const versionsResponse = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
      if (!versionsResponse.ok) throw new Error('No se pudo consultar la versión del juego.');
      const versions: string[] = await versionsResponse.json();
      const version = versions[0];
      const championsResponse = await fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/es_MX/champion.json`);
      if (!championsResponse.ok) throw new Error('No se pudo cargar el catálogo.');
      const response: RiotChampionResponse = await championsResponse.json();
      this.catalog.set(Object.values(response.data).map((item) => ({
        ...item,
        imageUrl: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${item.id}.png`,
        buildUrl: `https://u.gg/lol/champions/${item.id.toLocaleLowerCase()}/build`,
      })).sort((a, b) => a.name.localeCompare(b.name, 'es')));
    } catch {
      this.catalogError.set(true);
    } finally {
      this.catalogLoading.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void { this.closeChampion(); }
}
interface RiotChampionEntry {
  id: string;
  name: string;
  title: string;
  tags: string[];
  blurb: string;
  info: { difficulty: number };
  lore: string;
}
interface RiotChampionResponse { data: Record<string, RiotChampionEntry>; }
interface ChampionCatalogItem extends RiotChampionEntry { imageUrl: string; buildUrl: string; }
type AppSection = 'roles' | 'champions';
