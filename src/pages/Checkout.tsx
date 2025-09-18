import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { allServices, collectionNames } from "./Products/AllServices";
import { API } from "../App";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

interface DiscountInfo {
  _id: string;
  discountPercent: number;
  discountEnd: string;
  [key: string]: any;
}

const Checkout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [targetLinks, setTargetLinks] = useState<string[]>([""]);
  const [projectDetails, setProjectDetails] = useState<{ [key: string]: string }>({
    projectName: "",
    description: "",
    requirements: "",
    deadline: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<"" | "paypal" | "crypto">("");
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState("");
  const [collectionName, setCollectionName] = useState<string>("");
  const [discounts, setDiscounts] = useState<{ [key: string]: DiscountInfo }>({});

  const productId = searchParams.get("product");
  const qty = parseInt(searchParams.get("qty") || "1", 10);
  const isWebProduct = product?.id.startsWith("WEB_");

  // Load product and collectionName
  useEffect(() => {
    if (!productId) return;

    const found = allServices.find((item) => item.id === productId);
    setProduct(found || null);

    const foundCollection = collectionNames.find((col) =>
      col.services.some((s) => s.id === productId)
    );
    setCollectionName(foundCollection?.collectionName || "");

    if (qty < 1 || qty > 100 || isNaN(qty)) {
      setWarning("Quantity must be between 1 and 100.");
      setQuantity(qty);
    } else {
      setWarning("");
      setQuantity(qty);
    }
  }, [productId, qty]);

  // Fetch discounts
  useEffect(() => {
    if (!collectionName) return;

    const fetchDiscounts = async () => {
      try {
        const res = await fetch(`${API}/api/auth/discounts/${collectionName}`);
        const data = await res.json();
        if (data.success && Array.isArray(data.products)) {
          const mappedDiscounts: { [key: string]: DiscountInfo } = {};
          data.products.forEach((prod: DiscountInfo) => {
            if (prod.discountPercent > 0 && prod.discountEnd) {
              mappedDiscounts[prod._id] = prod;
            }
          });
          setDiscounts(mappedDiscounts);
        }
      } catch (err) {
        console.error("Error fetching discounts:", err);
      }
    };

    fetchDiscounts();
  }, [collectionName]);

  const parseUnitPrice = (price: string): number => {
    const match = price.match(/\$([\d.]+)/);
    return match ? parseFloat(match[1]) : 0;
  };

  const parseServiceAmount = (price: string): { amount: number; unit: string } => {
    const match = price.match(/\/\s*([\d,]+)\s*(.+)/);
    if (match) {
      const amount = parseInt(match[1].replace(/,/g, ""), 10);
      const unit = match[2].trim();
      return { amount, unit };
    }
    return { amount: 0, unit: "" };
  };

  const isValidUrl = (url: string): boolean => {
    try { new URL(url); return true; } catch { return false; }
  };

  const allLinksValid = targetLinks.every((link) => isValidUrl(link));

  const handleAddLink = () => setTargetLinks([...targetLinks, ""]);
  const handleChangeLink = (index: number, value: string) => {
    const updated = [...targetLinks]; updated[index] = value; setTargetLinks(updated);
  };
  const handleDeleteLink = (index: number) => {
    if (targetLinks.length === 1) return;
    setTargetLinks(targetLinks.filter((_, i) => i !== index));
  };

  const handleProjectDetailChange = (field: string, value: string) => {
    setProjectDetails((prev) => ({ ...prev, [field]: value }));
  };

  const getDiscountedPrice = (): number => {
    if (!product) return 0;
    const basePrice = parseUnitPrice(product.price);
    const discount = discounts[product.id];
    if (discount) {
      const now = new Date().getTime();
      const endTime = new Date(discount.discountEnd).getTime();
      if (endTime > now) {
        return +(basePrice * (1 - discount.discountPercent / 100)).toFixed(2);
      }
    }
    return basePrice;
  };

  const handlePayment = async (method: "paypal" | "crypto") => {
    if (!product) return;
    if (quantity < 1 || quantity > 100) { setWarning("Quantity must be between 1 and 100."); return; }

    if (isWebProduct) {
      const allFilled = Object.values(projectDetails).every((v) => v.trim() !== "");
      if (!allFilled) { setWarning("Please fill all project details."); return; }
    } else {
      if (!allLinksValid) { setWarning("Please enter valid target links."); return; }
    }

    setLoading(true); setWarning(""); setPaymentMethod(method);

    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const email = userData.email;
      if (!email) return (window.location.href = "/signup");

      const verifyRes = await fetch(`${API}/api/auth/check-verification?email=${email}`);
      const verifyData = await verifyRes.json();
      if (!verifyData.verified) return (window.location.href = "/signup");

      
    let cart;
   if (method === "crypto") {
  cart = [{
    id: product.id,
    quantity,
    ...(isWebProduct
      ? { projectDetails: Object.values(projectDetails).join(", ") }
      : { targetLinks: targetLinks.join(", ") })
  }];
   }
   else {
      // PayPal keeps original structure
      cart = [{ id: product.id, quantity, ...(isWebProduct ? { projectDetails } : { targetLinks }) }];
    }

      let response;
      if (method === "paypal") {
        response = await fetch(`${API}/api/paypal/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ cart, email }),
        });
        const data = await response.json();
        if (!data?.jsonResponse?.id) throw new Error("Invalid PayPal response");
        window.location.href = `https://www.paypal.com/checkoutnow?token=${data.jsonResponse.id}`;
      } else {
        response = await fetch(`${API}/api/crypto/create-payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ cart, email }),
        });
        const data = await response.json();
        if (!data?.invoice?.invoice_url) throw new Error("Invalid crypto response");
        window.location.href = data.invoice.invoice_url;
      }
    } catch (err) {
      console.error("Checkout failed:", err);
      setWarning(`Checkout failed: ${err instanceof Error ? err.message : "Try again later."}`);
    } finally { setLoading(false); }
  };

  if (!product) return <div className="container py-5">Loading...</div>;

  const unitPrice = getDiscountedPrice();
  const totalPrice = quantity >= 1 && quantity <= 100 ? unitPrice * quantity : 0;
  const isQtyValid = quantity >= 1 && quantity <= 100;

  const { amount, unit } = parseServiceAmount(product.price);
  const totalServices = amount * quantity;

  const discount = discounts[product.id];
  const hasDiscount = discount && new Date(discount.discountEnd).getTime() > new Date().getTime();

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Checkout Summary</h2>

      <div className="card shadow-lg p-4 rounded-4 mx-auto" style={{ maxWidth: "600px" }}>
        <div className="d-flex align-items-center mb-4">
          <img src={product.image} alt={product.name} width={80} className="me-3 rounded" />
          <div>
            <h5 className="mb-1 fw-bold">{product.name}</h5>
            {hasDiscount ? (
              <p className="mb-1">
                <span className="text-muted text-decoration-line-through">{product.price}</span>{" "}
                <span className="text-success fw-bold">${unitPrice.toFixed(2)}</span>
              </p>
            ) : (
              <p className="text-muted mb-1">{product.price}</p>
            )}
            <small className="text-secondary">{product.description}</small>
          </div>
        </div>

        <div className="mb-3">
          {isWebProduct ? (
            <>
              <label className="form-label fw-medium">Share Your Project Details</label>
              <div className="mb-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Project Name"
                  value={projectDetails.projectName}
                  onChange={(e) => handleProjectDetailChange("projectName", e.target.value)}
                />
              </div>
              <div className="mb-2">
                <textarea
                  className="form-control"
                  placeholder="Project Description"
                  value={projectDetails.description}
                  onChange={(e) => handleProjectDetailChange("description", e.target.value)}
                />
              </div>
              <div className="mb-2">
                <textarea
                  className="form-control"
                  placeholder="Requirements / Notes"
                  value={projectDetails.requirements}
                  onChange={(e) => handleProjectDetailChange("requirements", e.target.value)}
                />
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Deadline"
                  value={projectDetails.deadline}
                  onChange={(e) => handleProjectDetailChange("deadline", e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <label className="form-label fw-medium">
                Share Channel/Username/App URL or Video URL Here <span className="text-danger">*</span>
               </label>
              {targetLinks.map((link, index) => (
                <div key={index} className="input-group mb-2">
                  <input
                    type="url"
                    className={`form-control ${link && !isValidUrl(link) ? "is-invalid" : ""}`}
                    placeholder="Enter URL"
                    value={link}
                    onChange={(e) => handleChangeLink(index, e.target.value)}
                    required
                  />
                  {index === targetLinks.length - 1 && (
                    <button type="button" className="btn btn-outline-success" onClick={handleAddLink}>➕</button>
                  )}
                  {targetLinks.length > 1 && (
                    <button type="button" className="btn btn-outline-danger ms-1" onClick={() => handleDeleteLink(index)} title="Delete this link">➖</button>
                  )}
                  {link && !isValidUrl(link) && <div className="invalid-feedback">Enter a valid URL.</div>}
                </div>
              ))}
            </>
          )}
        </div>

        {amount > 0 && !isWebProduct && (
          <div className="alert alert-info fw-medium">
            You will get: <strong>{totalServices.toLocaleString()} {unit}</strong>
          </div>
        )}

        <div className="d-flex justify-content-between mb-2">
          <span className="fw-medium">Quantity</span>
          <span>x{quantity}</span>
        </div>

        <div className="d-flex justify-content-between mb-2">
          <span className="fw-medium">Unit Price</span>
          <span>${unitPrice.toFixed(2)}</span>
        </div>

        <hr />

        <div className="d-flex justify-content-between fs-5 fw-bold mb-2">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        {warning && <div className="alert alert-warning">{warning}</div>}

       <div className="d-flex flex-column gap-3">
  <button
    className="btn btn-primary btn-lg rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2"
    onClick={() => handlePayment("paypal")}
    disabled={loading || !isQtyValid || (!isWebProduct && !allLinksValid)}
  >
    {loading && paymentMethod === "paypal" ? (
      <>
        Processing <span className="dot-wave"><span></span><span></span><span></span></span>
      </>
    ) : (
      "PayPal or Debit/Credit Card"
    )}
  </button>

  <p className="text-center text-muted mb-0">OR</p>

  <button
    className="btn btn-dark btn-lg rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2"
    onClick={() => handlePayment("crypto")}
    disabled={loading || !isQtyValid || (!isWebProduct && !allLinksValid)}
  >
    {loading && paymentMethod === "crypto" ? (
      <>
        Processing <span className="dot-wave"><span></span><span></span><span></span></span>
      </>
    ) : (
      "Crypto"
    )}
  </button> 
   </div>

      </div>
    </div>
  );
};

export default Checkout;
