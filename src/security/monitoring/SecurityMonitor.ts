// src/security/monitoring/SecurityMonitor.ts
type SecurityEvent = {
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  details: string;
  stackTrace?: string;
  resourceId?: string;
  userId?: string;
};

export class SecurityMonitor {
  private events: SecurityEvent[] = [];
  private thresholds: Map<string, number> = new Map();
  private alertCallbacks: ((event: SecurityEvent) => void)[] = [];
  private isMonitoring = false;
  private performanceMonitor: PerformanceMonitor;
  
  private static readonly MAX_EVENTS = 10000;
  private static readonly ALERT_THRESHOLDS = {
    buffer_overflow: 3,
    shader_injection: 1,
    memory_exhaustion: 2,
    context_loss: 1
  };
  
  constructor(private device: IDevice) {
    this.performanceMonitor = new PerformanceMonitor();
    this.initializeThresholds();
  }
  
  public logSecurityEvent(event: Omit<SecurityEvent, 'timestamp'>): void {
    const fullEvent: SecurityEvent = {
      ...event,
      timestamp: Date.now()
    };
    
    // Add stack trace for debugging
    if (event.severity === 'high' || event.severity === 'critical') {
      fullEvent.stackTrace = new Error().stack;
    }
    
    this.events.push(fullEvent);
    
    // Maintain event limit
    if (this.events.length > SecurityMonitor.MAX_EVENTS) {
      this.events.shift();
    }
    
    // Check thresholds
    this.checkEventThresholds(fullEvent);
    
    // Trigger alerts if needed
    if (this.shouldAlert(fullEvent)) {
      this.triggerAlert(fullEvent);
    }
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Security] ${event.type}: ${event.details}`);
    }
  }
  
  public beginFrame(): void {
    this.isMonitoring = true;
    this.performanceMonitor.beginFrame();
  }
  
  public endFrame(): void {
    this.isMonitoring = false;
    
    // Check for anomalies in this frame
    const frameMetrics = this.performanceMonitor.endFrame();
    this.analyzeFrameMetrics(frameMetrics);
  }
  
  public beginCommandExecution(): void {
    this.performanceMonitor.beginCommandExecution();
  }
  
  public endCommandExecution(): void {
    this.performanceMonitor.endCommandExecution();
  }
  
  public logResourceCreation(type: string, size: number): void {
    this.logSecurityEvent({
      type: 'resource_created',
      severity: 'low',
      details: `Created ${type} of size ${size} bytes`
    });
  }
  
  public validateShader(shaderSource: string): ValidationResult {
    const validator = new ShaderValidator();
    return validator.validate(shaderSource);
  }
  
  public validateBufferAccess(
    buffer: IBuffer,
    offset: number,
    size: number
  ): ValidationResult {
    const validator = new BufferValidator();
    return validator.validate(buffer, offset, size);
  }
  
  public getSecurityReport(): SecurityReport {
    const recentEvents = this.events.slice(-100);
    const criticalEvents = recentEvents.filter(e => e.severity === 'critical');
    const highEvents = recentEvents.filter(e => e.severity === 'high');
    
    return {
      totalEvents: this.events.length,
      criticalEvents: criticalEvents.length,
      highSeverityEvents: highEvents.length,
      recentEvents,
      performanceMetrics: this.performanceMonitor.getMetrics(),
      recommendations: this.generateRecommendations()
    };
  }
  
  private initializeThresholds(): void {
    Object.entries(SecurityMonitor.ALERT_THRESHOLDS).forEach(([key, value]) => {
      this.thresholds.set(key, value);
    });
  }
  
  private checkEventThresholds(event: SecurityEvent): void {
    const eventType = event.type;
    const threshold = this.thresholds.get(eventType);
    
    if (threshold) {
      const recentCount = this.countRecentEvents(eventType, 60000); // 1 minute
      if (recentCount >= threshold) {
        this.logSecurityEvent({
          type: 'threshold_exceeded',
          severity: 'high',
          details: `Event type "${eventType}" exceeded threshold of ${threshold} in 1 minute`
        });
      }
    }
  }
  
  private countRecentEvents(type: string, timeWindow: number): number {
    const now = Date.now();
    return this.events.filter(e => 
      e.type === type && 
      (now - e.timestamp) < timeWindow
    ).length;
  }
  
  private shouldAlert(event: SecurityEvent): boolean {
    return event.severity === 'critical' || 
           (event.severity === 'high' && this.isMonitoring);
  }
  
  private triggerAlert(event: SecurityEvent): void {
    this.alertCallbacks.forEach(callback => {
      try {
        callback(event);
      } catch (error) {
        console.error('Error in security alert callback:', error);
      }
    });
    
    // In production, could send to monitoring service
    if (process.env.NODE_ENV === 'production') {
      this.sendToMonitoringService(event);
    }
  }
  
  private analyzeFrameMetrics(metrics: FrameMetrics): void {
    // Check for performance anomalies
    if (metrics.frameTime > 100) {
      this.logSecurityEvent({
        type: 'frame_time_high',
        severity: 'medium',
        details: `Frame time ${metrics.frameTime}ms exceeds threshold`
      });
    }
    
    if (metrics.memoryUsage > 0.9) {
      this.logSecurityEvent({
        type: 'memory_usage_high',
        severity: 'high',
        details: `Memory usage ${(metrics.memoryUsage * 100).toFixed(1)}%`
      });
    }
  }
  
  private generateRecommendations(): string[] {
    const recommendations: string[] = [];
    const metrics = this.performanceMonitor.getMetrics();
    
    if (metrics.averageFrameTime > 33) {
      recommendations.push('Optimize rendering: Frame time exceeds 33ms target');
    }
    
    const highSeverityEvents = this.events.filter(e => 
      e.severity === 'high' || e.severity === 'critical'
    ).length;
    
    if (highSeverityEvents > 10) {
      recommendations.push('Review security events: Multiple high-severity events detected');
    }
    
    return recommendations;
  }
  
  private sendToMonitoringService(event: SecurityEvent): void {
    // Implementation for sending to external monitoring service
    // Could be Sentry, Datadog, custom API, etc.
  }
}
