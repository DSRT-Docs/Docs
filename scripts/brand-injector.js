/**
 * DSRT Engine Brand Injector
 * Automatically injects brand headers into source files
 */

const fs = require('fs');
const path = require('path');
const { BRAND, BUILD } = require('../src/brand/constants.js');

class BrandInjector {
    constructor() {
        this.brand = BRAND;
        this.build = BUILD;
        this.template = this._loadTemplate();
        this.processedFiles = 0;
        this.errors = [];
    }
    
    _loadTemplate() {
        return `/**
 * DSRT Engine - {{MODULE_NAME}}
 * @module DSRT/{{MODULE_PATH}}
 * @version ${this.brand.VERSION}
 * @build ${this.build.BUILD}
 * @revision ${this.brand.REVISION}
 * 
 * @copyright ${this.brand.COPYRIGHT}
 * @license ${this.brand.LICENSE}
 * @author ${this.brand.AUTHOR.NAME} <${this.brand.AUTHOR.EMAIL}>
 * 
 * @see {@link ${this.brand.URLS.DOCS}|Documentation}
 * @see {@link ${this.brand.URLS.API}|API Reference}
 * @see {@link ${this.brand.URLS.EXAMPLES}|Examples}
 * 
 * @description
 * {{DESCRIPTION}}
 * 
 * @example
 * // Example usage
 * import { {{EXPORT_NAME}} } from 'dsrt-engine';
 * 
 * const instance = new {{EXPORT_NAME}}();
 * instance.method();
 * 
 * @tutorial getting-started
 */

// Brand marker - DO NOT REMOVE
// @dsrt-engine:module-id={{MODULE_ID}}
// @dsrt-engine:module-version=${this.brand.VERSION}
// @dsrt-engine:build-date=${this.build.TIMESTAMP}
`;
    }
    
    injectFile(filePath) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            
            // Skip if already has brand header
            if (content.includes('@dsrt-engine:module-id')) {
                return false;
            }
            
            // Extract module info
            const moduleInfo = this._extractModuleInfo(filePath, content);
            
            // Generate brand header
            const brandHeader = this._generateHeader(moduleInfo);
            
            // Inject header
            const newContent = brandHeader + '\n\n' + content;
            
            // Write back
            fs.writeFileSync(filePath, newContent, 'utf8');
            
            this.processedFiles++;
            console.log(`✓ Brand injected: ${path.relative(process.cwd(), filePath)}`);
            
            return true;
        } catch (error) {
            this.errors.push({
                file: filePath,
                error: error.message
            });
            console.error(`✗ Error injecting brand: ${filePath}`, error.message);
            return false;
        }
    }
    
    _extractModuleInfo(filePath, content) {
        const relativePath = path.relative(path.join(__dirname, '../src'), filePath);
        const dirName = path.dirname(relativePath);
        const fileName = path.basename(filePath, '.js');
        
        // Extract class/export names
        const exportMatch = content.match(/export\s+(class|function)\s+(\w+)/);
        const exportName = exportMatch ? exportMatch[2] : this._camelCase(fileName);
        
        // Extract description from existing comments
        const descMatch = content.match(/\/\*\*[\s\S]*?\*\//);
        let description = '';
        if (descMatch) {
            const lines = descMatch[0].split('\n')
                .filter(line => line.includes('@description') || (!line.includes('@') && !line.includes('*/') && !line.includes('/*')))
                .map(line => line.replace('*', '').trim());
            description = lines.join(' ');
        }
        
        if (!description) {
            description = `${exportName} module for DSRT Engine`;
        }
        
        return {
            moduleName: this._titleCase(fileName.replace(/([A-Z])/g, ' $1').trim()),
            modulePath: dirName.replace(/\\/g, '/'),
            moduleId: `${dirName.replace(/\\/g, '.')}.${fileName}`.toLowerCase(),
            description: description,
            exportName: exportName
        };
    }
    
    _generateHeader(moduleInfo) {
        return this.template
            .replace(/\{\{MODULE_NAME\}\}/g, moduleInfo.moduleName)
            .replace(/\{\{MODULE_PATH\}\}/g, moduleInfo.modulePath)
            .replace(/\{\{MODULE_ID\}\}/g, moduleInfo.moduleId)
            .replace(/\{\{DESCRIPTION\}\}/g, moduleInfo.description)
            .replace(/\{\{EXPORT_NAME\}\}/g, moduleInfo.exportName);
    }
    
    _camelCase(str) {
        return str.replace(/-([a-z])/g, g => g[1].toUpperCase())
                  .replace(/^[a-z]/, g => g.toUpperCase());
    }
    
    _titleCase(str) {
        return str.replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    }
    
    injectDirectory(dirPath) {
        const files = fs.readdirSync(dirPath, { withFileTypes: true });
        
        for (const file of files) {
            const fullPath = path.join(dirPath, file.name);
            
            if (file.isDirectory()) {
                this.injectDirectory(fullPath);
            } else if (file.name.endsWith('.js')) {
                this.injectFile(fullPath);
            }
        }
    }
    
    run() {
        console.log('🚀 Starting DSRT Engine Brand Injection...');
        console.log(`📦 Version: ${this.brand.VERSION}`);
        console.log(`🏗️  Build: ${this.build.BUILD}`);
        console.log('---');
        
        const srcDir = path.join(__dirname, '../src');
        this.injectDirectory(srcDir);
        
        console.log('---');
        console.log(`✅ Brand injection complete!`);
        console.log(`📄 Processed files: ${this.processedFiles}`);
        
        if (this.errors.length > 0) {
            console.log(`❌ Errors: ${this.errors.length}`);
            this.errors.forEach(err => {
                console.log(`  - ${err.file}: ${err.error}`);
            });
        }
        
        // Generate brand report
        this._generateReport();
    }
    
    _generateReport() {
        const report = {
            timestamp: Date.now(),
            brand: this.brand,
            build: this.build,
            stats: {
                processedFiles: this.processedFiles,
                errors: this.errors.length,
                errorDetails: this.errors
            }
        };
        
        const reportPath = path.join(__dirname, '../dist/brand-report.json');
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
        
        console.log(`📊 Brand report generated: ${reportPath}`);
    }
}

// Run if called directly
if (require.main === module) {
    const injector = new BrandInjector();
    injector.run();
}

module.exports = BrandInjector;
