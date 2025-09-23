'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">ngx-builder-dnd documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/DndModule.html" data-type="entity-link" >DndModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' : 'data-bs-target="#xs-components-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' :
                                            'id="xs-components-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                            <li class="link">
                                                <a href="components/BuilderBlockActionButtonComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockActionButtonComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BuilderBlockActionsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockActionsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BuilderDropZoneComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderDropZoneComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DragItemPreviewComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DragItemPreviewComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DraggableItemComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DraggableItemComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DraggableItemsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DraggableItemsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DropIndicatorComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DropIndicatorComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' : 'data-bs-target="#xs-directives-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' :
                                        'id="xs-directives-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                        <li class="link">
                                            <a href="directives/BuilderBlockActionTemplateDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockActionTemplateDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/BuilderBlockActionsDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockActionsDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/BuilderBlockDropIndicatorDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockDropIndicatorDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/BuilderBlockHoverDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockHoverDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/BuilderBlockTemplateDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockTemplateDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/BuilderDropZoneDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderDropZoneDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/ClickOutsideDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClickOutsideDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DraggableDropBlockDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DraggableDropBlockDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DraggableTemplateDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DraggableTemplateDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DropTargetBlockDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DropTargetBlockDirective</a>
                                        </li>
                                    </ul>
                                </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' : 'data-bs-target="#xs-injectables-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' :
                                        'id="xs-injectables-links-module-DndModule-24aa831b61d7d4d7ae17dca06fbe4cb1cf490bb1b282db2d5b54b1fade91962b12d7e2d82f355dd70a70bd2456edfee5b302a74f185a7d9274b93a62e2a50d25"' }>
                                        <li class="link">
                                            <a href="injectables/BuilderBlockHoverService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockHoverService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/BuilderBlockSelectionService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlockSelectionService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/BuilderBlocksSandbox.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BuilderBlocksSandbox</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#directives-links"' :
                                'data-bs-target="#xs-directives-links"' }>
                                <span class="icon ion-md-code-working"></span>
                                <span>Directives</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="directives-links"' : 'id="xs-directives-links"' }>
                                <li class="link">
                                    <a href="directives/BaseBlockActionsDirective.html" data-type="entity-link" >BaseBlockActionsDirective</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/BaseDropBlock.html" data-type="entity-link" >BaseDropBlock</a>
                            </li>
                            <li class="link">
                                <a href="classes/DragDropBlockBase.html" data-type="entity-link" >DragDropBlockBase</a>
                            </li>
                            <li class="link">
                                <a href="classes/DropTargetBase.html" data-type="entity-link" >DropTargetBase</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/BuilderBlockHoverService.html" data-type="entity-link" >BuilderBlockHoverService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BuilderBlockSelectionService.html" data-type="entity-link" >BuilderBlockSelectionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BuilderBlocksSandbox.html" data-type="entity-link" >BuilderBlocksSandbox</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/BlockAction.html" data-type="entity-link" >BlockAction</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BuilderBlockActionTemplateContext.html" data-type="entity-link" >BuilderBlockActionTemplateContext</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BuilderBlockTemplateContext.html" data-type="entity-link" >BuilderBlockTemplateContext</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DraggableItemContext.html" data-type="entity-link" >DraggableItemContext</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PreviewComponent.html" data-type="entity-link" >PreviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SelectedItem.html" data-type="entity-link" >SelectedItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TreeItem.html" data-type="entity-link" >TreeItem</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});