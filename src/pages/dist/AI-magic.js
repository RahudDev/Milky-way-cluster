"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
require("./AI-magic.css");
var config_1 = require("../config");
var AIMagicGenerator = function (_a) {
    var platform = _a.platform, title = _a.title, subtitle = _a.subtitle, description = _a.description, placeholder = _a.placeholder, instructions = _a.instructions;
    var _b = react_1.useState(""), input = _b[0], setInput = _b[1];
    var _c = react_1.useState(""), result = _c[0], setResult = _c[1];
    var _d = react_1.useState(false), loading = _d[0], setLoading = _d[1];
    var _e = react_1.useState({}), copiedSections = _e[0], setCopiedSections = _e[1];
    var copyToClipboard = function (text, section) { return __awaiter(void 0, void 0, void 0, function () {
        var err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, navigator.clipboard.writeText(text)];
                case 1:
                    _a.sent();
                    setCopiedSections(function (prev) {
                        var _a;
                        return (__assign(__assign({}, prev), (_a = {}, _a[section] = true, _a)));
                    });
                    setTimeout(function () {
                        setCopiedSections(function (prev) {
                            var _a;
                            return (__assign(__assign({}, prev), (_a = {}, _a[section] = false, _a)));
                        });
                    }, 2000);
                    return [3 /*break*/, 3];
                case 2:
                    err_1 = _a.sent();
                    console.error("Failed to copy text: ", err_1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var handleGenerate = function () { return __awaiter(void 0, void 0, void 0, function () {
        var response, data, error_1;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!input.trim())
                        return [2 /*return*/];
                    setLoading(true);
                    setResult("");
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, fetch("https://api.openai.com/v1/responses", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + config_1.openai_api_key
                            },
                            body: JSON.stringify({
                                model: "gpt-4.1-mini",
                                input: instructions + "\n\nHere\u2019s the " + platform + " idea:\n\"" + input + "\""
                            })
                        })];
                case 2:
                    response = _c.sent();
                    return [4 /*yield*/, response.json()];
                case 3:
                    data = _c.sent();
                    if (data.output && ((_b = (_a = data.output[0]) === null || _a === void 0 ? void 0 : _a.content[0]) === null || _b === void 0 ? void 0 : _b.text)) {
                        setResult(data.output[0].content[0].text.trim());
                    }
                    else {
                        setResult("⚠️ No response received. Try again.");
                    }
                    return [3 /*break*/, 6];
                case 4:
                    error_1 = _c.sent();
                    console.error(error_1);
                    setResult("❌ Error generating text. Check console.");
                    return [3 /*break*/, 6];
                case 5:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var CopyButton = function (_a) {
        var section = _a.section, text = _a.text;
        return (react_1["default"].createElement("button", { onClick: function () { return copyToClipboard(text, section); }, className: "btn btn-sm btn-outline-light ms-auto d-flex align-items-center gap-1", style: {
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                transition: "all 0.3s ease"
            } }, copiedSections[section] ? (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement(lucide_react_1.Check, { size: 14, className: "text-success" }),
            react_1["default"].createElement("span", { className: "text-success" }, "Copied!"))) : (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement(lucide_react_1.Copy, { size: 14 }),
            react_1["default"].createElement("span", null, "Copy")))));
    };
    return (react_1["default"].createElement("div", { className: "magic-bg" },
        react_1["default"].createElement("div", { className: "floating-particles" },
            react_1["default"].createElement("div", { className: "particle particle-1" }),
            react_1["default"].createElement("div", { className: "particle particle-2" }),
            react_1["default"].createElement("div", { className: "particle particle-3" }),
            react_1["default"].createElement("div", { className: "particle particle-4" })),
        react_1["default"].createElement("div", { className: "content-wrapper" },
            react_1["default"].createElement("div", { className: "container-fluid" },
                react_1["default"].createElement("div", { className: "row min-vh-100 align-items-center justify-content-center p-4" },
                    react_1["default"].createElement("div", { className: "col-12 col-lg-10 col-xl-8" },
                        react_1["default"].createElement("div", { className: "text-center mb-5" },
                            react_1["default"].createElement("div", { className: "d-flex justify-content-center align-items-center mb-4" },
                                react_1["default"].createElement("div", { className: "position-relative" },
                                    react_1["default"].createElement(lucide_react_1.Wand2, { size: 64, className: "text-warning icon-bounce" }),
                                    react_1["default"].createElement(lucide_react_1.Stars, { size: 32, className: "text-info position-absolute top-0 end-0 icon-spin", style: { marginTop: "-8px", marginRight: "-8px" } }))),
                            react_1["default"].createElement("h1", { className: "display-1 fw-bold gradient-text mb-4 title-hero" }, title),
                            react_1["default"].createElement("p", { className: "lead text-light mb-3 subtitle-hero" }, subtitle),
                            react_1["default"].createElement("p", { className: "text-secondary fs-5" }, description)),
                        react_1["default"].createElement("div", { className: "glass-card p-4 p-md-5" },
                            react_1["default"].createElement("div", { className: "mb-4" },
                                react_1["default"].createElement("label", { className: "form-label text-light fs-5 fw-medium mb-3" },
                                    "Describe your ",
                                    platform,
                                    " content:"),
                                react_1["default"].createElement("textarea", { className: "form-control magic-input fs-5 p-4", value: input, onChange: function (e) { return setInput(e.target.value); }, placeholder: placeholder, rows: 4 })),
                            react_1["default"].createElement("div", { className: "text-center mb-4" },
                                react_1["default"].createElement("button", { className: "magic-btn", onClick: handleGenerate, disabled: loading || !input.trim() }, loading ? (react_1["default"].createElement(react_1["default"].Fragment, null,
                                    react_1["default"].createElement(lucide_react_1.Sparkles, { size: 20, className: "icon-spin text-warning" }),
                                    react_1["default"].createElement("span", null, "Generating..."))) : (react_1["default"].createElement(react_1["default"].Fragment, null,
                                    react_1["default"].createElement(lucide_react_1.Wand2, { size: 20 }),
                                    react_1["default"].createElement("span", null, "Generate"),
                                    react_1["default"].createElement("span", { style: { fontSize: "1.5rem" } }, "\u2728"))))),
                            loading && (react_1["default"].createElement("div", { className: "text-center mb-4" },
                                react_1["default"].createElement("div", { className: "loading-dots" },
                                    react_1["default"].createElement("div", { className: "loading-dot bg-info" }),
                                    react_1["default"].createElement("div", { className: "loading-dot bg-warning" }),
                                    react_1["default"].createElement("div", { className: "loading-dot bg-danger" })),
                                react_1["default"].createElement("p", { className: "text-light" }, "AI is analyzing your content..."))),
                            result && (react_1["default"].createElement("div", { className: "results-card p-4 mb-4" },
                                react_1["default"].createElement("div", { className: "d-flex align-items-center justify-content-between mb-3" },
                                    react_1["default"].createElement("div", { className: "d-flex align-items-center gap-2" },
                                        react_1["default"].createElement(lucide_react_1.Sparkles, { size: 24, className: "text-warning" }),
                                        react_1["default"].createElement("h2", { className: "h4 text-light fw-bold mb-0" },
                                            "AI ",
                                            platform,
                                            " Results"))),
                                result
                                    .split(/(?=\d+\.)/) // split when a line starts with number + dot
                                    .filter(function (p) { return p.trim().length > 0; })
                                    .map(function (para, index, arr) {
                                    // Paragraph 1 (index 0) → plain text
                                    // Separate header from body
                                    var lines = para.trim().split("\n");
                                    var header = /^\d+\s/.test(lines[0]) ? lines[0] : null;
                                    var body = header ? lines.slice(1).join("\n").trim() : para.trim();
                                    if (index === 0) {
                                        return (react_1["default"].createElement("div", { key: index, className: "text-light fs-5 lh-lg mb-4", style: { whiteSpace: "pre-line" } }, para.trim()));
                                    }
                                    // Paragraphs 2–4 (index 1–3) → card with copy button
                                    if (index > 0 && index < 4) {
                                        return (react_1["default"].createElement("div", { key: index, className: "bg-dark bg-opacity-25" },
                                            header && (react_1["default"].createElement("div", { className: "text-light fs-5 lh-lg mb-4", style: { whiteSpace: "pre-line" } }, header)),
                                            body && (react_1["default"].createElement(react_1["default"].Fragment, null,
                                                react_1["default"].createElement("div", { className: "d-flex  justify-content-between align-items-start mb-2" }),
                                                react_1["default"].createElement("div", { className: "text-light border rounded mb-4 p-3  border-secondary fs-5 lh-lg", style: { whiteSpace: "pre-line" } },
                                                    body,
                                                    react_1["default"].createElement(CopyButton, { section: "para-" + index, text: body }))))));
                                    }
                                    // Paragraph 5 (index 4) → plain text (no card, no copy)
                                    if (index === 4) {
                                        return (react_1["default"].createElement("div", { key: index, className: "text-light fs-5 lh-lg mb-4", style: { whiteSpace: "pre-line" } }, para.trim()));
                                    }
                                    // The rest (index 5+) → grouped "More Results"
                                    if (index === 5) {
                                        var remaining = arr.slice(5).join("\n\n");
                                        return (react_1["default"].createElement("div", { key: "remaining", className: "mt-4 p-3 rounded border border-secondary bg-dark bg-opacity-10" },
                                            react_1["default"].createElement("div", { className: "text-light fs-5 lh-lg", style: { whiteSpace: "pre-line" } }, remaining.trim())));
                                    }
                                    return null;
                                }))))))))));
};
exports["default"] = AIMagicGenerator;
