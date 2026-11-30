import { Routes } from '@angular/router';
import { ProfilesComponent } from './profiles/profiles.component';
import { FreeZoneComponent } from './free-zone/free-zone.component';
import { MejoraComponent } from './mejora/mejora.component';
import { StatsComponent } from './stats/stats.component';
import { SettingsComponent } from './settings/settings.component';

export const routes: Routes = [
  { path: '', component: ProfilesComponent },
  { path: 'zona-libre', component: FreeZoneComponent },
  { path: 'mejora', component: MejoraComponent },
  { path: 'estadisticas', component: StatsComponent },
  { path: 'ajustes', component: SettingsComponent },
  { path: '**', redirectTo: '' },
];
