import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LabState {
  activeLabId: string | null;
  currentStep: number;
  completedSteps: number[];
  cliHistory: string[];
  cliMode: 'user' | 'privileged' | 'global' | 'interface' | 'router';
  hostname: string;
  deviceType: 'router' | 'switch';
  interfaceConfig: Record<string, InterfaceConfig>;
  routingTable: RouteEntry[];
  vlanDatabase: VlanEntry[];
}

interface InterfaceConfig {
  ip?: string;
  mask?: string;
  status: 'up' | 'down';
  description?: string;
}

interface RouteEntry {
  network: string;
  mask: string;
  nextHop?: string;
  interface?: string;
  metric: number;
  type: 'C' | 'S' | 'O' | 'R';
}

interface VlanEntry {
  id: number;
  name: string;
  interfaces: string[];
}

const labSlice = createSlice({
  name: 'lab',
  initialState: {
    activeLabId: null,
    currentStep: 0,
    completedSteps: [],
    cliHistory: [],
    cliMode: 'user',
    hostname: 'Router',
    deviceType: 'router',
    interfaceConfig: {},
    routingTable: [],
    vlanDatabase: [],
  } as LabState,
  reducers: {
    startLab(state, action: PayloadAction<{ labId: string; deviceType: 'router' | 'switch' }>) {
      state.activeLabId = action.payload.labId;
      state.currentStep = 0;
      state.completedSteps = [];
      state.cliHistory = [`\r\nWelcome to CCNA Master Academy CLI Simulator\r\nCisco IOS Software, Version 15.2(4)M3\r\n`];
      state.cliMode = 'user';
      state.hostname = action.payload.deviceType === 'router' ? 'Router' : 'Switch';
      state.deviceType = action.payload.deviceType;
      state.interfaceConfig = {};
      state.routingTable = [];
      state.vlanDatabase = [{ id: 1, name: 'default', interfaces: [] }];
    },
    addCLILine(state, action: PayloadAction<string>) {
      state.cliHistory.push(action.payload);
    },
    setCLIMode(state, action: PayloadAction<LabState['cliMode']>) {
      state.cliMode = action.payload;
    },
    setHostname(state, action: PayloadAction<string>) {
      state.hostname = action.payload;
    },
    completeStep(state, action: PayloadAction<number>) {
      if (!state.completedSteps.includes(action.payload)) {
        state.completedSteps.push(action.payload);
        state.currentStep = action.payload + 1;
      }
    },
    configureInterface(state, action: PayloadAction<{ iface: string; config: InterfaceConfig }>) {
      state.interfaceConfig[action.payload.iface] = action.payload.config;
    },
    addRoute(state, action: PayloadAction<RouteEntry>) {
      state.routingTable.push(action.payload);
    },
    addVlan(state, action: PayloadAction<VlanEntry>) {
      if (!state.vlanDatabase.find(v => v.id === action.payload.id)) {
        state.vlanDatabase.push(action.payload);
      }
    },
    endLab(state) {
      state.activeLabId = null;
    },
  },
});

export const {
  startLab, addCLILine, setCLIMode, setHostname, completeStep,
  configureInterface, addRoute, addVlan, endLab,
} = labSlice.actions;

export default labSlice.reducer;
