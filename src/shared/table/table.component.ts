import { Component, EventEmitter, input, output } from '@angular/core';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  class?: string;
  width?: string;
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  standalone: true
})
export class TableComponent {
  columns = input<TableColumn[]>([]);
  data = input<any[]>([]);
  rowClick = output<EventEmitter<any>>();
  sortChange = output<EventEmitter<string>>();
}