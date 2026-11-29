<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue';
import { useData } from 'vitepress';
const { lang } = useData();
const ru = computed(() => lang.value === 'ru');
const publishingOpen = ref(false);
const PublishingWorkflowExample = defineAsyncComponent(() => import('./PublishingWorkflowExample.vue'));
const togglePublishing = (event: Event) => { publishingOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const tableWorkflowsOpen = ref(false);
const applicationExtensionsOpen = ref(false);
const integrationFeedbackOpen = ref(false);
const TableWorkflowsExample = defineAsyncComponent(() => import('./TableWorkflowsExample.vue'));
const ApplicationExtensionsExample = defineAsyncComponent(() => import('./ApplicationExtensionsExample.vue'));
const IntegrationFeedbackExample = defineAsyncComponent(() => import('./IntegrationFeedbackExample.vue'));
const toggleTableWorkflows = (event: Event) => { tableWorkflowsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleApplicationExtensions = (event: Event) => { applicationExtensionsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleIntegrationFeedback = (event: Event) => { integrationFeedbackOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const tableColumnsOpen = ref(false);
const TableColumnsExample = defineAsyncComponent(() => import('./TableColumnsExample.vue'));
const toggleTableColumns = (event: Event) => { tableColumnsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const documentIOOpen = ref(false);
const DocumentIOExample = defineAsyncComponent(() => import('./DocumentIOExample.vue'));
const toggleDocumentIO = (event: Event) => { documentIOOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const attachmentsOpen = ref(false);
const documentAnchorsOpen = ref(false);
const documentTemplatesOpen = ref(false);
const AttachmentsExample = defineAsyncComponent(() => import('./AttachmentsExample.vue'));
const DocumentAnchorsExample = defineAsyncComponent(() => import('./DocumentAnchorsExample.vue'));
const DocumentTemplatesExample = defineAsyncComponent(() => import('./DocumentTemplatesExample.vue'));
const toggleAttachments = (event: Event) => { attachmentsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleDocumentAnchors = (event: Event) => { documentAnchorsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleDocumentTemplates = (event: Event) => { documentTemplatesOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const sourceOpen = ref(false);
const inlineViewsOpen = ref(false);
const mappingOpen = ref(false);
const recipesOpen = ref(false);
const SourceEditingExample = defineAsyncComponent(() => import('./SourceEditingExample.vue'));
const InlineNodeViewsExample = defineAsyncComponent(() => import('./InlineNodeViewsExample.vue'));
const StructuralMappingExample = defineAsyncComponent(() => import('./StructuralMappingExample.vue'));
const RecipesExample = defineAsyncComponent(() => import('./RecipesExample.vue'));
const toggleSource = (event: Event) => { sourceOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleInlineViews = (event: Event) => { inlineViewsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleMapping = (event: Event) => { mappingOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleRecipes = (event: Event) => { recipesOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const mediaOpen = ref(false);
const markdownOpen = ref(false);
const quoteOpen = ref(false);
const navigationOpen = ref(false);
const textToolsOpen = ref(false);
const codeBlocksOpen = ref(false);
const MediaFormulaExample = defineAsyncComponent(() => import('./MediaFormulaExample.vue'));
const AdvancedMarkdownExample = defineAsyncComponent(() => import('./AdvancedMarkdownExample.vue'));
const TextToolsExample = defineAsyncComponent(() => import('./TextToolsExample.vue'));
const CodeBlocksExample = defineAsyncComponent(() => import('./CodeBlocksExample.vue'));
const BlockNavigationExample = defineAsyncComponent(() => import('./BlockNavigationExample.vue'));
const toggleNavigation = (event: Event) => { navigationOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleTextTools = (event: Event) => { textToolsOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleCodeBlocks = (event: Event) => { codeBlocksOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const ListQuoteInputExample = defineAsyncComponent(() => import('./ListQuoteInputExample.vue'));
const toggleMedia = (event: Event) => { mediaOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleMarkdown = (event: Event) => { markdownOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
const toggleQuote = (event: Event) => { quoteOpen.value = (event.currentTarget as HTMLDetailsElement).open; };
</script>

<template>
  <section class="home-optional-examples">
    <h2>{{ ru ? 'Дополнительные примеры' : 'Additional examples' }}</h2>
    <p>{{ ru ? 'Откройте нужный раздел, чтобы запустить дополнительный редактор с выбранными возможностями.' : 'Open a section to start an additional editor with the selected capabilities.' }}</p>
    <details @toggle="togglePublishing"><summary>{{ ru ? 'Написать, сохранить, опубликовать' : 'Write, save and publish' }}</summary><PublishingWorkflowExample v-if="publishingOpen" /></details>
    <details @toggle="toggleTableWorkflows"><summary>{{ ru ? 'Таблицы для повседневной работы' : 'Everyday table workflows' }}</summary><TableWorkflowsExample v-if="tableWorkflowsOpen" /></details>
    <details @toggle="toggleApplicationExtensions"><summary>{{ ru ? 'Сущности, блоки и переменные приложения' : 'Application entities, callouts and variables' }}</summary><ApplicationExtensionsExample v-if="applicationExtensionsOpen" /></details>
    <details @toggle="toggleIntegrationFeedback"><summary>{{ ru ? 'Попробовать внедрение и подготовить отзыв' : 'Try an integration and prepare feedback' }}</summary><IntegrationFeedbackExample v-if="integrationFeedbackOpen" /></details>
    <details @toggle="toggleTableColumns"><summary>{{ ru ? 'Ширина столбцов таблицы' : 'Table column widths' }}</summary><TableColumnsExample v-if="tableColumnsOpen" /></details>
    <details @toggle="toggleDocumentIO"><summary>{{ ru ? 'Импорт и экспорт документов' : 'Document import and export' }}</summary><DocumentIOExample v-if="documentIOOpen" /></details>
    <details @toggle="toggleAttachments"><summary>{{ ru ? 'Файлы: вставка и загрузка' : 'Files: insertion and upload' }}</summary><AttachmentsExample v-if="attachmentsOpen" /></details>
    <details @toggle="toggleDocumentAnchors"><summary>{{ ru ? 'Якоря и переходы внутри документа' : 'Anchors and links inside a document' }}</summary><DocumentAnchorsExample v-if="documentAnchorsOpen" /></details>
    <details @toggle="toggleDocumentTemplates"><summary>{{ ru ? 'Готовые шаблоны и фрагменты' : 'Ready templates and fragments' }}</summary><DocumentTemplatesExample v-if="documentTemplatesOpen" /></details>
    <details @toggle="toggleSource"><summary>{{ ru ? 'Безопасный HTML-исходник' : 'Safe HTML source editing' }}</summary><SourceEditingExample v-if="sourceOpen" /></details>
    <details @toggle="toggleInlineViews"><summary>{{ ru ? 'Узлы внутри области редактирования' : 'Node views inside the editor' }}</summary><InlineNodeViewsExample v-if="inlineViewsOpen" /></details>
    <details @toggle="toggleMapping"><summary>{{ ru ? 'Позиции через структурные изменения' : 'Positions through structural edits' }}</summary><StructuralMappingExample v-if="mappingOpen" /></details>
    <details @toggle="toggleRecipes"><summary>{{ ru ? 'Готовые рецепты расширений' : 'Application extension recipes' }}</summary><RecipesExample v-if="recipesOpen" /></details>
    <details @toggle="toggleNavigation"><summary>{{ ru ? 'Навигация вокруг изображений и объектов' : 'Navigation around images and objects' }}</summary><BlockNavigationExample v-if="navigationOpen" /></details>
    <details @toggle="toggleTextTools"><summary>{{ ru ? 'Интервалы и перенос форматирования' : 'Paragraph layout and format painter' }}</summary><TextToolsExample v-if="textToolsOpen" /></details>
    <details @toggle="toggleCodeBlocks"><summary>{{ ru ? 'Блоки кода и подсветка' : 'Code blocks and highlighting' }}</summary><CodeBlocksExample v-if="codeBlocksOpen" /></details>
    <details @toggle="toggleMedia"><summary>{{ ru ? 'Видео и математические формулы' : 'Video and mathematical formulas' }}</summary><MediaFormulaExample v-if="mediaOpen" /></details>
    <details @toggle="toggleMarkdown"><summary>{{ ru ? 'Расширенный Markdown: импорт и экспорт' : 'Extended Markdown import and export' }}</summary><AdvancedMarkdownExample v-if="markdownOpen" /></details>
    <details @toggle="toggleQuote"><summary>{{ ru ? 'Удаление на границах цитат в списке' : 'Deletion at list quote boundaries' }}</summary><ListQuoteInputExample v-if="quoteOpen" /></details>
  </section>
</template>

<style scoped>
.home-optional-examples { margin: 24px 0; }
.home-optional-examples details { margin: 12px 0; }
.home-optional-examples summary { padding: 12px; cursor: pointer; border: 1px solid var(--vp-c-divider); border-radius: 8px; font-weight: 600; }
</style>
