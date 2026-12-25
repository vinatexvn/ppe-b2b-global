import type {
  FootwearSubFilterId,
  GloveSubFilterId,
  WorkwearSubFilterId,
} from "../brand-content";
import type { CertFilterId, IncotermCode } from "../format";

export interface SubFilterCopy {
  readonly label: string;
  readonly summary: string;
}

export interface HeroSlideCopy {
  readonly tabTitle: string;
  readonly tabSub: string;
  readonly eyebrow: string;
  readonly summary: string;
}

export interface DivisionCardCopy {
  readonly countSuffix: string;
  readonly title: string;
  readonly desc: string;
  readonly cta: string;
}

export interface SectorCardCopy {
  readonly code: string;
  readonly title: string;
  readonly environments: string;
  readonly description: string;
}

export interface UiDictionary {
  readonly nav: {
    readonly topTagline: string;
    readonly portLabel: string;
    readonly factorySubline: string;
    readonly workwear: string;
    readonly rainwear: string;
    readonly safetyVests: string;
    readonly safetyGloves: string;
    readonly safetyShoes: string;
    readonly helmets: string;
    readonly industriesGeo: string;
    readonly divisionsHub: string;
    readonly insights: string;
    readonly searchCatalogueLink: string;
    readonly compare: string;
    readonly compareShort: string;
    readonly rfq: string;
    readonly rfqShort: string;
    readonly languageLabel: string;
    readonly districtHcmc: string;
    readonly hotlineLabel: string;
    readonly homeBreadcrumb: string;
  };
  readonly footer: {
    readonly companyDesc: string;
    readonly taxIdLabel: string;
    readonly plantHqLabel: string;
    readonly exportPortLabel: string;
    readonly divisionsHeading: string;
    readonly b2bDivisionsLink: string;
    readonly industryMatrixLink: string;
    readonly techAnatomyLink: string;
    readonly plantOemLink: string;
    readonly insightsLink: string;
    readonly complianceHeading: string;
    readonly tradeDocsHeading: string;
    readonly tradeDocsBody: string;
    readonly languageHeading: string;
    readonly rightsReserved: string;
    readonly moqFooterNote: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly h1Before: string;
    readonly h1Accent: string;
    readonly h1After: string;
    readonly slideLabel: string;
    readonly exploreCatalogueBtn: string;
    readonly filterPrefix: string;
    readonly buildRfqBtn: string;
    readonly kpiShoesWord: string;
    readonly kpiItemsWord: string;
    readonly kpiMixSizes: string;
    readonly kpiFabricsSuffix: string;
    readonly kpiQcSub: string;
    readonly specShort: string;
    readonly marqueeItems: readonly string[];
    readonly slides: readonly [HeroSlideCopy, HeroSlideCopy, HeroSlideCopy, HeroSlideCopy];
  };
  readonly home: {
    readonly divisionsEyebrow: string;
    readonly divisionsHeading: string;
    readonly divisionsLead: string;
    readonly hubBtn: string;
    readonly divisionCards: {
      readonly protective_clothing: DivisionCardCopy;
      readonly rainwear: DivisionCardCopy;
      readonly safety_vests: DivisionCardCopy;
      readonly hand_protection: DivisionCardCopy;
      readonly safety_footwear: DivisionCardCopy;
      readonly head_protection: DivisionCardCopy;
    };
    readonly industriesEyebrow: string;
    readonly industriesHeading: string;
    readonly industriesLead: string;
    readonly flagshipLabel: string;
    readonly filterSectorBtn: string;
    readonly sectors: readonly [
      SectorCardCopy,
      SectorCardCopy,
      SectorCardCopy,
      SectorCardCopy,
      SectorCardCopy,
      SectorCardCopy,
    ];
    readonly catalogueEyebrow: string;
    readonly catalogueHeading: string;
    readonly catalogueSub: string;
    readonly emptyTitle: string;
    readonly emptySub: string;
    readonly resetAllFiltersBtn: string;
    readonly techEyebrow: string;
    readonly techHeading: string;
    readonly openFootwearGuideLink: string;
    readonly shoeExplorerTitle: string;
    readonly coreSpotlightPrefix: string;
    readonly inspectSpecPdfBtn: string;
    readonly dielectricBootsBtn: string;
    readonly executiveSeriesBtn: string;
    readonly anatomyLayers: readonly [
      { readonly code: string; readonly title: string; readonly detail: string },
      { readonly code: string; readonly title: string; readonly detail: string },
      { readonly code: string; readonly title: string; readonly detail: string },
      { readonly code: string; readonly title: string; readonly detail: string },
    ];
    readonly fabricsHeading: string;
    readonly fabricsSub: string;
    readonly fabrics: readonly [
      { readonly category: string; readonly performance: string },
      { readonly category: string; readonly performance: string },
      { readonly category: string; readonly performance: string },
      { readonly category: string; readonly performance: string },
      { readonly category: string; readonly performance: string },
      { readonly category: string; readonly performance: string },
    ];
    readonly factoryEyebrow: string;
    readonly factoryHeadingBefore: string;
    readonly factoryLead: string;
    readonly pillarWord: string;
    readonly pillars: readonly [
      { readonly metric: string; readonly title: string; readonly detail: string },
      { readonly metric: string; readonly title: string; readonly detail: string },
      { readonly metric: string; readonly title: string; readonly detail: string },
      { readonly metric: string; readonly title: string; readonly detail: string },
    ];
    readonly boothCaptionTitle: string;
    readonly boothCaptionBody: string;
    readonly pipelineHeading: string;
    readonly pipelineSub: string;
    readonly openRfqDrawerBtn: string;
    readonly steps: readonly [
      { readonly step: string; readonly timeline: string; readonly title: string; readonly detail: string },
      { readonly step: string; readonly timeline: string; readonly title: string; readonly detail: string },
      { readonly step: string; readonly timeline: string; readonly title: string; readonly detail: string },
      { readonly step: string; readonly timeline: string; readonly title: string; readonly detail: string },
    ];
    readonly indicativeDisclaimer: string;
    readonly catHubsHeading: string;
    readonly catHubsSub: string;
    readonly stdHubsHeading: string;
    readonly stdHubsSub: string;
  };
  readonly filter: {
    readonly consoleTitle: string;
    readonly consoleSub: string;
    readonly showAll: string;
    readonly paginatePerPage: string;
    readonly resetAll: string;
    readonly viewing: string;
    readonly of: string;
    readonly skus: string;
    readonly page: string;
    readonly prev: string;
    readonly next: string;
    readonly searchPlaceholder: string;
    readonly sortFeatured: string;
    readonly sortFastest: string;
    readonly sortSku: string;
    readonly sortName: string;
    readonly stdFilterHeading: string;
    readonly shoeFinderTitle: string;
    readonly workwearFinderTitle: string;
    readonly gloveFinderTitle: string;
    readonly footwearSubs: Record<FootwearSubFilterId, SubFilterCopy>;
    readonly workwearSubs: Record<WorkwearSubFilterId, SubFilterCopy>;
    readonly gloveSubs: Record<GloveSubFilterId, SubFilterCopy>;
    readonly certOptions: Record<CertFilterId, { readonly label: string; readonly description: string }>;
    readonly quickFilterPlaceholder: string;
    readonly clearFilter: string;
    readonly certifiedModelsHeading: string;
    readonly backFullFinder: string;
  };
  readonly card: {
    readonly quickSpec: string;
    readonly compareAdd: string;
    readonly comparingActive: string;
    readonly mixSizes: string;
    readonly daysShort: string;
    readonly specsAndPdf: string;
    readonly addRfq: string;
  };
  readonly detail: {
    readonly backToAllPpe: string;
    readonly inComparison: string;
    readonly compareSpecs: string;
    readonly viewMatrix: string;
    readonly pdfDatasheet: string;
    readonly orderTermsHeading: string;
    readonly minOrderLabel: string;
    readonly quoteBasisLabel: string;
    readonly quoteOnRequest: string;
    readonly packIncrementLabel: string;
    readonly multiplesOf: string;
    readonly mixSizesNote: string;
    readonly configureRfqHeading: string;
    readonly sizeLabel: string;
    readonly colorLabel: string;
    readonly lineQtyLabel: string;
    readonly alreadyInRfq: string;
    readonly moqNote: string;
    readonly addLineBtn: string;
    readonly engineeringOverview: string;
    readonly certsHeading: string;
    readonly stdBodyCol: string;
    readonly stdEditionCol: string;
    readonly stdRatingCol: string;
    readonly compliantLabel: string;
    readonly specTableHeading: string;
    readonly skuRefRow: string;
    readonly ppeCategoryRow: string;
    readonly moqRow: string;
    readonly combinedSizesColors: string;
    readonly packIncrementRow: string;
    readonly sizeRangeRow: string;
    readonly colorwaysRow: string;
    readonly leadTimeRow: string;
    readonly calendarDaysPort: string;
    readonly datasheetRow: string;
    readonly downloadPrefix: string;
  };
  readonly compare: {
    readonly trayTitle: string;
    readonly clearBtn: string;
    readonly compareSideBySideBtn: string;
    readonly matrixEyebrow: string;
    readonly matrixHeading: string;
    readonly addSkuSlotPlaceholder: string;
    readonly emptyTitle: string;
    readonly emptySub: string;
    readonly specCol: string;
    readonly addMoqToRfqBtn: string;
    readonly fastestBadge: string;
    readonly daysWord: string;
  };
  readonly rfq: {
    readonly deskEyebrow: string;
    readonly drawerHeading: string;
    readonly emptyTitle: string;
    readonly emptySub: string;
    readonly quickAddHeading: string;
    readonly section1Lines: string;
    readonly clearAllBtn: string;
    readonly moqMetLabel: string;
    readonly topUpBtn: string;
    readonly qtyLabel: string;
    readonly splitVariantBtn: string;
    readonly section2Shipping: string;
    readonly incotermShortTags: Record<IncotermCode, string>;
    readonly incotermSummaries: Record<
      IncotermCode,
      { readonly summary: string; readonly portPlaceholder: string }
    >;
    readonly destinationPortLabel: string;
    readonly optionalForFob: string;
    readonly coCqTitle: string;
    readonly coCqDesc: string;
    readonly section3Buyer: string;
    readonly companyNameLabel: string;
    readonly companyPlaceholder: string;
    readonly contactNameLabel: string;
    readonly contactPlaceholder: string;
    readonly destinationCountryLabel: string;
    readonly keyMarketsGroup: string;
    readonly allCountriesGroup: string;
    readonly businessEmailLabel: string;
    readonly notesLabel: string;
    readonly notesPlaceholder: string;
    readonly totalVolumeLabel: string;
    readonly adjustMoqWarning: string;
    readonly submittingBtn: string;
    readonly submitBtnPrefix: string;
    readonly submitBtnSuffix: string;
    readonly resolveFieldsError: string;
    readonly networkError: string;
    readonly receiptTitle: string;
    readonly receiptSub: string;
    readonly receiptIdLabel: string;
    readonly receiptDestTimeLabel: string;
    readonly receiptDossierLabel: string;
    readonly receiptRequested: string;
    readonly receiptStandardDocs: string;
    readonly receiptSkuCol: string;
    readonly receiptMoqCol: string;
    readonly receiptQtyCol: string;
    readonly receiptNewBtn: string;
    readonly receiptDoneBtn: string;
  };
  readonly collection: {
    readonly standardScopeLabel: string;
    readonly overviewHeading: string;
    readonly directFactorySupply: string;
    readonly moqCardNote: string;
    readonly leadTimeCardTitle: string;
    readonly leadTimeCardNote: string;
    readonly incotermsCardNote: string;
    readonly quoteCardNote: string;
    readonly footwearGuideEyebrow: string;
    readonly footwearGuideHeading: string;
    readonly euSizeCol: string;
    readonly footMmCol: string;
    readonly workwearSizeEyebrow: string;
    readonly workwearSizeHeading: string;
    readonly sizeCol: string;
    readonly heightCol: string;
    readonly weightCol: string;
    readonly chestCol: string;
    readonly waistCol: string;
    readonly indexTableHeading: string;
    readonly colSkuProduct: string;
    readonly colDivision: string;
    readonly colStandards: string;
    readonly colMoqPack: string;
    readonly colLead: string;
    readonly colDatasheet: string;
    readonly relatedStandardsHeading: string;
    readonly matchedDivisionsHeading: string;
    readonly matchedWord: string;
  };
  readonly insights: {
    readonly sectionEyebrow: string;
    readonly sectionHeading: string;
    readonly viewAllHubBtn: string;
    readonly studioPhotosWord: string;
    readonly photosWord: string;
    readonly readFullReportBtn: string;
    readonly quickGalleryBtn: string;
    readonly fullArticleBtn: string;
    readonly quickViewBtn: string;
    readonly auditCardBadge: string;
    readonly auditCardHeading: string;
    readonly auditCardBody: string;
    readonly auditBullets: readonly [string, string, string, string];
    readonly requestOfficialQuoteBtn: string;
    readonly openAllArticlesBtn: string;
    readonly modalHighlightsHeading: string;
    readonly openDedicatedUrlBtn: string;
    readonly hubBreadcrumb: string;
    readonly hubEyebrow: string;
    readonly hubHeading: string;
    readonly hubLead: string;
    readonly statPrograms: string;
    readonly statPhotos: string;
    readonly statMoq: string;
    readonly plateWord: string;
    readonly studioArchiveTag: string;
    readonly dockEyebrow: string;
    readonly dockHeading: string;
    readonly dockBody: string;
    readonly quoteFeaturedBtn: string;
    readonly openRfqDrawerBtn: string;
    readonly browseCategoryPrefix: string;
    readonly takeawaysHeading: string;
    readonly sectionWord: string;
    readonly technicalReportTag: string;
    readonly relatedStandardsDivisions: string;
    readonly divisionSuffix: string;
    readonly complianceHubSuffix: string;
    readonly featuredModelsEyebrow: string;
    readonly featuredModelsHeading: string;
    readonly viewAllPrefix: string;
    readonly specPdfShort: string;
    readonly moreProgramsHeading: string;
    readonly allProgramsLink: string;
  };
}
