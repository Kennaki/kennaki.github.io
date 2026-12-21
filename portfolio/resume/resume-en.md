# Jianqiu (Kensyuu) Gai

Senior iOS Engineer　/　Mobile SDK Architecture  /  Mobile Security

Mobile　+86 13182870092   +86 13182970092

Email　gaijianqiu@gmail.com   616096372@qq.com

Portfolio　https://kennaki.github.io/portfolio/index-en.html

## Education and languages

Nanjing University of Chinese Medicine    /    Bachelor of Management in E-Commerce, full-time, 2012

English: CET-6 (high score). Technical documentation, SDK manuals and everyday conversation.

## Profile

**iOS engineering**　Over a decade building apps in **Swift, SwiftUI and Objective-C** and integrating **C/C++** networking code into commercial SDKs. Led a mobile team and served as deputy R&D team lead.

**SDK architecture**　Led the extraction of shared **Bluetooth connectivity** for Mi Fit and Zepp. Took over an **iOS security SDK** and traced failures across app callbacks, runtime checks and local proxies.

**AI-assisted development**　Used **Claude Code and Codex** to build an API monitoring pipeline with **Apache Flink**. Owned task breakdown, code review, web integration and deployment on an internal network.

## Technical skills

**Mobile**　Swift, SwiftUI, UIKit, Objective-C, C/C++, React Native, HarmonyOS SDK

**Design & delivery**　MVVM, Clean Architecture, modularization, CocoaPods, Git, CI/CD, test automation

**Security & performance**　Objective-C Runtime, Mach-O, hook detection, GCD, RunLoop, LLDB, profiling

**Connectivity**　Bluetooth, Wi-Fi provisioning, TCP/IP, sockets, OpenSSL, TLS, kqueue, DNS

**Data & backend**　Java, Flink, Kafka, Elasticsearch, MySQL, Spring MVC, Docker, Kubernetes

## Experience

### State Grid Electric Power Research Institute Co., Ltd. (on-site project)　Apr 2022 – Oct 2026

iOS Engineer · Mobile Team Lead (2023) · Deputy R&D Team Lead (2025)

Maintained two security SDKs, led the HarmonyOS SDK release and coordinated delivery of API monitoring. Wrote feasibility and design documents, investigated cross-platform issues and presented technical findings.

### Huami Technology · Nanjing　Jan 2020 – Apr 2022

iOS Engineer · Device Modularization Lead

Built wearable features, integrated Bluetooth devices and led work on a shared connectivity component.

### Tuya Smart · Hangzhou　Oct 2018 – Jan 2020

iOS Engineer

Built device SDKs, account linking, hardware test automation and build size checks.

### YOHO! · Nanjing New Power Media　Mar 2016 – Oct 2018

iOS Engineer

Worked on cross-platform commerce features, live streaming and native A/B tests.

### Tuniu Travel　Oct 2012 – Mar 2016

iOS Engineer

Built iPad retail and travel pages, supported releases and diagnosed performance issues.

## Projects　/　Mobile security and networking

### 01　iOS security monitoring SDK

iOS Development Lead　/　SwiftUI · Objective-C · C/C++ · Mach-O · GCD · LLDB

Took over the iOS SDK and the hookengine static library when vendor support ended. Extended security checks beyond startup while keeping the existing integration API.

- **Host integration**　Built a SwiftUI host to test initialization, sign-in and sub-app switching. Versioned user changes so selected callbacks could identify stale results from a previous session.
- **Policy management**　Exposed policy snapshots with the configuration source and refresh result. Traced cache validation and fallback settings to identify which checks remained active after a failed refresh.
- **Scheduling**　Serialized scheduler state on a GCD queue and staggered checks with one-shot timers. Paused timers in the background, checked deadlines on return and coalesced network-triggered checks.
- **Runtime security**　Inspected Mach-O import slots and chained fixups. Used the Objective-C runtime to identify the image containing each method implementation (IMP) when investigating injection and hooks.
- **False positives**　Compared known-good devices with test samples for jailbreak, debugging, proxy and certificate signals. Kept thread ratios as diagnostics after observing them on normal devices.
- **Risk state**　Tracked active risk types and fingerprints. Tested injection, recovery and recurrence in one process to distinguish an ongoing condition from a new event.
- **Delivery**　Queued events by destination. Acknowledging one copy removed only that copy, leaving failed deliveries eligible for retry within storage and expiry limits.

Case study　https://kennaki.github.io/portfolio/projects/mobile-security-en.html

### 02　Enterprise secure access SDK

iOS & Network Engineer　/　Objective-C++ · C/C++ · OpenSSL · Socket · kqueue

Maintained ISCP / SSAG clients that map authorized internal services to local ports. Investigated loss of access after network changes and crashes during teardown.

- **Connection setup**　Traced Objective-C calls into the C/C++ network loop. Separated DNS selection, TCP connection, TLS handshake and authentication timing from connection lifetime.
- **Port mapping**　Compared access control lists (ACLs), active listeners and cached ports to identify why individual services could fail after successful gateway authentication.
- **Proxy I/O**　Maintained the kqueue event loop. Compared readiness events with actual socket reads and writes to distinguish available data, temporary blocking and peer shutdown.
- **Reconnection**　Coalesced network events by sequence number on a serial queue. Checked retry intervals and in-flight flags across Wi-Fi changes, app activation and call completion.
- **Resource ownership**　Distinguished a caller timeout from worker termination. Traced connection pool, listener and SSL cleanup order and documented reproduction and regression checks.

Case study　https://kennaki.github.io/portfolio/projects/secure-access-en.html

## Projects　/　Stream processing and wearable devices

### 03　Real-time mobile API monitoring and security analytics

Full-Stack Engineer　/　Java · Apache Flink · Kafka · Elasticsearch · Spring MVC

Integrated a new analytics pipeline with an existing web console. Used Claude Code and Codex to assist implementation and owned field definitions, code review, integration and deployment.

- **Ingestion**　Assembled HTTP requests and responses with Zeek. Routed logs through Kafka to five Flink jobs with separate consumer groups for access, inventory, attacks, vulnerabilities and sensitive data.
- **Enrichment**　Matched hosts and URLs to application rules in MySQL. Used a device index and local cache to enrich mobile web requests and trace gaps in the console.
- **Stream processing**　Combined per-record checks with Flink DataStream processing-time windows. Counted devices per token over five minutes and tokens per device over one minute.
- **Rule validation**　Defined input fields, grouping keys, window triggers and expected output counts. Used distinct test identifiers to distinguish one window decision from multiple device risk records.
- **Indexing**　Appended access records to Elasticsearch and updated inventory by raw URL, host and method. Found a filter mismatch that could count risk documents as extra visits.
- **Web integration**　Adapted Spring MVC queries while retaining JSP filters and pagination. Traced zero status codes to nested JSON parsing and verified that the corrected page displayed HTTP 200.
- **AI-assisted coding**　Specified interface contracts and acceptance criteria for generated code. Checked sample logs against job output and UI queries, then documented confirmed causes and reproduction steps.
- **Deployment**　Matched four job JARs to five Flink entry points and checked the web WAR. Diagnosed stale Docker image reuse on Kubernetes nodes and prepared offline installation and test materials.

Case study　https://kennaki.github.io/portfolio/projects/api-security-en.html

### 04　Huami · Shared connectivity for Mi Fit and Zepp

Device Modularization Lead　/　Swift · SwiftUI · Bluetooth · MVVM · CBB

Built and maintained health, watch face, experimental and world clock features. Led the extraction of reusable Bluetooth connectivity into a shared component (CBB).

- **UI state**　Used Swift, SwiftUI and MVVM to separate rendering from presentation state. Kept watch face selection and styling independent of the connectivity layer.
- **Component design**　Applied Clean Architecture to define a shared connection contract while keeping watch face and world clock rules in their respective features.
- **Bluetooth integration**　Separated connection status from business decisions. For example, a feature can decide whether to retain a selection when communication is unavailable.
- **Delivery**　Coordinated staffing and tracked component readiness separately from feature adoption. Evaluated SwiftUI, developed Git hooks and wrote technical documentation.

Case study　https://kennaki.github.io/portfolio/projects/huami-en.html

## Projects　/　Commercial SDKs, tooling and commerce

### 05　Tuya Smart · Device SDK and account linking

iOS Engineer　/　Objective-C · C · CocoaPods · Wi-Fi · Universal Links

Maintained a commercial SDK for first-party and third-party apps. Supported distribution via CocoaPods and GitHub, built Wi-Fi provisioning and scheduling features, and adapted the SDK for ODM/OEM apps.

- **Protocol support**　Extended provisioning and query protocols, updated public APIs and maintained a C packet sender. The team also made the sender available separately to PaaS customers.
- **Partner integration**　Worked on Amazon Alexa and Google Home account linking. Confirmed which app initiated each flow and which supplied linking data with partners in written English.
- **Branded apps**　Helped design and roll out Universal Links with fourth-level domains to route users from an integration entry point to the appropriate branded app.

Case study　https://kennaki.github.io/portfolio/projects/tuya-en.html

### 06　Tuya Smart · Hardware test automation and build size checks

iOS & Tools Engineer　/　PeerTalk · USB · usbmuxd · WDA · Python · CI · LinkMap

Developed a physical-device test setup for repeated runs across routers and a continuous integration module to trace growth in app packages.

- **Device automation**　Set up PeerTalk and a WDA test environment. Integrated macOS and iOS so a Mac could receive cloud commands and drive provisioning, device control and OTA updates over USB.
- **Build analysis**　Wrote Python checks for LinkMap files to flag potentially unused files. Detected duplicate images, compressed resources and measured individual modules and static libraries.
- **Reporting**　Compared module and library sizes with configured limits. Emailed reports to help release engineers identify which dependencies or assets contributed to package growth.

### 07　YOHO! · Mobile commerce and cross-platform features

iOS Engineer　/　Objective-C · React Native · WeChat Mini Programs · Native A/B Test

- **Feature development**　Helped integrate React Native into the existing iOS app. Worked on live streaming, WeChat Mini Programs and native A/B testing.
- **Performance**　Investigated slow launches, UI stalls and stability issues in production by tracing symptoms through the native view lifecycle.

### 08　Tuniu · iPad commerce and travel detail pages

iOS Engineer　/　Objective-C · UIKit · Runtime · RunLoop

- **Native development**　Built iPad shopping and travel detail screens, handled interaction and network requests, supported releases and followed up on production issues.
- **Monitoring**　Tracked startup time, UI responsiveness and energy use. Investigated performance using the Objective-C runtime, RunLoop and view lifecycle.
